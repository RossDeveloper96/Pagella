import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthProvider';
import type { GroupMember } from '@/types/database';

export function useMyGroup() {
  const { user } = useAuth();
  const [groupId, setGroupId] = useState<string | null>(null);
  const [role, setRole] = useState<GroupMember['role']>('player');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('group_members')
      .select('group_id, role')
      .eq('player_id', user.id)
      .limit(1)
      .single()
      .then(({ data }) => {
        if (data) {
          setGroupId(data.group_id);
          setRole(data.role as GroupMember['role']);
        }
        setLoading(false);
      });
  }, [user]);

  const isAdmin = role === 'owner' || role === 'manager';
  const isOwner = role === 'owner';

  return { groupId, role, isAdmin, isOwner, loading };
}
