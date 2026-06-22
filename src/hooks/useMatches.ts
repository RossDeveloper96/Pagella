import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthProvider';
import { useMyGroup } from './useMyGroup';
import type { Match, MatchPlayer } from '@/types/database';

export type MatchWithMeta = Match & {
  totalPlayers: number;
  confirmed: number;
  needsVote: boolean;
  userConfirmed: boolean;
  players: Pick<MatchPlayer, 'player_id' | 'confermato'>[];
};

export function useMatches() {
  const { user } = useAuth();
  const { groupId } = useMyGroup();
  const [matches, setMatches] = useState<MatchWithMeta[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMatches = useCallback(async () => {
    if (!user || !groupId) return;
    setLoading(true);

    const [{ data: matchData }, { data: votedData }] = await Promise.all([
      supabase
        .from('matches')
        .select('*, match_players(player_id, confermato)')
        .eq('group_id', groupId)
        .order('quando', { ascending: false }),
      supabase
        .from('votes')
        .select('match_id')
        .eq('voter_id', user.id),
    ]);

    const votedMatchIds = new Set((votedData ?? []).map((v: any) => v.match_id));

    const result: MatchWithMeta[] = (matchData ?? []).map((m: any) => {
      const players: Pick<MatchPlayer, 'player_id' | 'confermato'>[] = m.match_players ?? [];
      const isParticipant = players.some((p) => p.player_id === user.id);
      const userConfirmed = players.some((p) => p.player_id === user.id && p.confermato);
      return {
        ...m,
        match_players: undefined,
        totalPlayers: players.length,
        confirmed: players.filter((p) => p.confermato).length,
        needsVote: m.status === 'finita' && isParticipant && !votedMatchIds.has(m.id),
        userConfirmed,
        players,
      };
    });

    setMatches(result);
    setLoading(false);
  }, [user, groupId]);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  const toVote = matches.filter((m) => m.needsVote);
  const upcoming = matches.filter((m) => m.status === 'programmata');
  const archive = matches.filter((m) => m.status === 'finita' && !m.needsVote);

  return { matches, toVote, upcoming, archive, loading, refresh: fetchMatches };
}
