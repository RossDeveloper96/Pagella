import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { ClassificaRow } from '@/types/database';

export function useClassifica() {
  const [rows, setRows] = useState<ClassificaRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('classifica').select('*');
    if (data) {
      setRows(
        data.map((r: any) => ({
          ...r,
          media: parseFloat(r.media),
          partite: parseInt(r.partite, 10),
        }))
      );
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { rows, loading, refresh: fetch };
}
