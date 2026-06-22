import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthProvider';
import type { Match, Vote, Profile } from '@/types/database';

export type MatchPlayerDetail = {
  player_id: string;
  squadra: 'A' | 'B' | null;
  confermato: boolean;
  profile: Profile;
};

export type MatchDetail = Match & {
  players: MatchPlayerDetail[];
  votes: Vote[];
  userIsParticipant: boolean;
  userHasVoted: boolean;
  userConfirmed: boolean;
};

export function useMatch(matchId: string | undefined) {
  const { user } = useAuth();
  const [match, setMatch] = useState<MatchDetail | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchMatch = useCallback(async () => {
    if (!matchId || !user) return;
    setLoading(true);

    const [{ data: matchData }, { data: votesData }] = await Promise.all([
      supabase
        .from('matches')
        .select(`
          *,
          match_players(
            player_id, squadra, confermato,
            profiles:player_id(id, nome, nickname, ruolo, numero, eta, foto_url, created_at)
          )
        `)
        .eq('id', matchId)
        .single(),
      supabase
        .from('votes')
        .select('*')
        .eq('match_id', matchId),
    ]);

    if (!matchData) {
      setLoading(false);
      return;
    }

    const players: MatchPlayerDetail[] = (matchData.match_players ?? []).map((mp: any) => ({
      player_id: mp.player_id,
      squadra: mp.squadra,
      confermato: mp.confermato,
      profile: mp.profiles,
    }));

    const votes = (votesData ?? []) as Vote[];
    const userIsParticipant = players.some((p) => p.player_id === user.id);
    const userHasVoted = votes.some((v) => v.voter_id === user.id);
    const userConfirmed = players.some((p) => p.player_id === user.id && p.confermato);

    setMatch({
      id: matchData.id,
      group_id: matchData.group_id,
      created_by: matchData.created_by,
      quando: matchData.quando,
      luogo: matchData.luogo,
      formato: matchData.formato,
      status: matchData.status,
      score_a: matchData.score_a,
      score_b: matchData.score_b,
      created_at: matchData.created_at,
      players,
      votes,
      userIsParticipant,
      userHasVoted,
      userConfirmed,
    });
    setLoading(false);
  }, [matchId, user]);

  useEffect(() => {
    fetchMatch();
  }, [fetchMatch]);

  const teamA = match?.players.filter((p) => p.squadra === 'A') ?? [];
  const teamB = match?.players.filter((p) => p.squadra === 'B') ?? [];
  const unassigned = match?.players.filter((p) => !p.squadra) ?? [];

  const avgForPlayer = useCallback(
    (playerId: string) => {
      if (!match) return null;
      const pv = match.votes.filter((v) => v.ratee_id === playerId);
      if (!pv.length) return null;
      return pv.reduce((s, v) => s + v.voto, 0) / pv.length;
    },
    [match],
  );

  return { match, teamA, teamB, unassigned, loading, refresh: fetchMatch, avgForPlayer };
}
