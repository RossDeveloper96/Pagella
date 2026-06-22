import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useMyGroup } from './useMyGroup';
import type { Profile, MemberRole } from '@/types/database';

export type MemberWithProfile = {
  player_id: string;
  role: MemberRole;
  profile: Profile;
};

export function useGroupMembers() {
  const { groupId } = useMyGroup();
  const [members, setMembers] = useState<MemberWithProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMembers = useCallback(async () => {
    if (!groupId) return;
    setLoading(true);

    const { data } = await supabase
      .from('group_members')
      .select(`
        player_id, role,
        profiles:player_id(id, nome, nickname, ruolo, numero, eta, foto_url, created_at)
      `)
      .eq('group_id', groupId);

    if (data) {
      setMembers(
        data.map((m: any) => ({
          player_id: m.player_id,
          role: m.role as MemberRole,
          profile: m.profiles,
        })),
      );
    }
    setLoading(false);
  }, [groupId]);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  const promote = useCallback(
    async (playerId: string) => {
      if (!groupId) return;
      await supabase
        .from('group_members')
        .update({ role: 'manager' })
        .eq('group_id', groupId)
        .eq('player_id', playerId);
      fetchMembers();
    },
    [groupId, fetchMembers],
  );

  const demote = useCallback(
    async (playerId: string) => {
      if (!groupId) return;
      await supabase
        .from('group_members')
        .update({ role: 'player' })
        .eq('group_id', groupId)
        .eq('player_id', playerId);
      fetchMembers();
    },
    [groupId, fetchMembers],
  );

  const admins = members.filter((m) => m.role === 'owner' || m.role === 'manager');
  const players = members.filter((m) => m.role === 'player');

  return { members, admins, players, loading, refresh: fetchMembers, promote, demote };
}
