import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthProvider';
import type { Profile, Vote, GroupMember } from '@/types/database';

type ProfileStats = {
  media: number | null;
  partite: number;
  mvp: number;
};

type PagellaRicevuta = Vote & { voter: Pick<Profile, 'nickname'> };

export function useProfile(playerId?: string) {
  const { user } = useAuth();
  const id = playerId ?? user?.id;
  const [profile, setProfile] = useState<Profile | null>(null);
  const [membership, setMembership] = useState<GroupMember | null>(null);
  const [stats, setStats] = useState<ProfileStats>({ media: null, partite: 0, mvp: 0 });
  const [pagelle, setPagelle] = useState<PagellaRicevuta[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    if (!id) return;
    setLoading(true);

    const [profileRes, memberRes, votesRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', id).single(),
      supabase.from('group_members').select('*').eq('player_id', id).limit(1).single(),
      supabase.from('votes').select('*, voter:profiles!votes_voter_id_fkey(nickname)').eq('ratee_id', id).order('created_at', { ascending: false }),
    ]);

    if (profileRes.data) setProfile(profileRes.data as Profile);
    if (memberRes.data) setMembership(memberRes.data as GroupMember);

    const votes = (votesRes.data ?? []) as PagellaRicevuta[];
    setPagelle(votes);

    if (votes.length > 0) {
      const avg = votes.reduce((s, v) => s + v.voto, 0) / votes.length;
      const matchIds = [...new Set(votes.map((v) => v.match_id))];

      // Count MVP: matches where this player had the highest avg
      let mvpCount = 0;
      for (const mid of matchIds) {
        const { data: matchVotes } = await supabase
          .from('votes')
          .select('ratee_id, voto')
          .eq('match_id', mid);
        if (!matchVotes) continue;

        const byPlayer: Record<string, number[]> = {};
        matchVotes.forEach((v) => {
          (byPlayer[v.ratee_id] ??= []).push(v.voto);
        });
        let bestId = '';
        let bestAvg = -1;
        for (const [pid, voti] of Object.entries(byPlayer)) {
          const a = voti.reduce((s, x) => s + x, 0) / voti.length;
          if (a > bestAvg) { bestAvg = a; bestId = pid; }
        }
        if (bestId === id && bestAvg >= 7) mvpCount++;
      }

      setStats({ media: avg, partite: matchIds.length, mvp: mvpCount });
    } else {
      const { count } = await supabase
        .from('match_players')
        .select('*', { count: 'exact', head: true })
        .eq('player_id', id);
      setStats({ media: null, partite: count ?? 0, mvp: 0 });
    }

    setLoading(false);
  }, [id]);

  useEffect(() => { fetch(); }, [fetch]);

  return { profile, membership, stats, pagelle, loading, refresh: fetch };
}
