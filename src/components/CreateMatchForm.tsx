import { useState } from 'react';
import { View, Text, Platform, StyleSheet } from 'react-native';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthProvider';
import { useMyGroup } from '@/hooks/useMyGroup';
import { Field } from '@/components/ui/Field';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

const FORMATI = ['Calcetto 5v5', 'Calcio a 7', 'Campo a 11'] as const;
type Formato = (typeof FORMATI)[number];

type Props = {
  onCreated: () => void;
  onCancel: () => void;
};

export function CreateMatchForm({ onCreated, onCancel }: Props) {
  const { user } = useAuth();
  const { groupId } = useMyGroup();
  const [quando, setQuando] = useState('');
  const [luogo, setLuogo] = useState('');
  const [formato, setFormato] = useState<Formato>('Calcetto 5v5');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async () => {
    if (!user || !groupId || !quando.trim() || !luogo.trim()) return;
    setLoading(true);
    setError('');

    const quandoDate = parseQuando(quando.trim());

    const { data: match, error: matchErr } = await supabase
      .from('matches')
      .insert({
        group_id: groupId,
        created_by: user.id,
        quando: quandoDate,
        luogo: luogo.trim(),
        formato,
        status: 'programmata',
      })
      .select('id')
      .single();

    if (matchErr || !match) {
      setError(matchErr?.message ?? 'Errore nella creazione');
      setLoading(false);
      return;
    }

    const { data: members } = await supabase
      .from('group_members')
      .select('player_id')
      .eq('group_id', groupId);

    if (members?.length) {
      const rows = members.map((m: any) => ({
        match_id: match.id,
        player_id: m.player_id,
        confermato: m.player_id === user.id,
      }));
      await supabase.from('match_players').insert(rows);
    }

    setLoading(false);
    onCreated();
  };

  return (
    <View>
      <Text style={styles.title}>Nuova partita</Text>
      <Text style={styles.lead}>Organizza la prossima sfida. Gli altri ricevono l'invito e confermano.</Text>

      <Field
        label="Quando"
        value={quando}
        onChangeText={setQuando}
        placeholder="es. 2026-06-25 21:00"
        {...(Platform.OS === 'web' ? { inputMode: 'text' as any } : {})}
      />
      <Field label="Dove" value={luogo} onChangeText={setLuogo} placeholder="es. Campetto San Pietro" />

      <View style={styles.field}>
        <Text style={styles.label}>Formato</Text>
        <View style={styles.chips}>
          {FORMATI.map((f) => (
            <Chip key={f} label={f.includes('11') ? '11v11' : f.includes('7') ? '7v7' : '5v5'} selected={formato === f} onPress={() => setFormato(f)} />
          ))}
        </View>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button
        label={loading ? 'Creo...' : 'Crea e invita la rosa'}
        onPress={handleCreate}
        disabled={loading || !quando.trim() || !luogo.trim()}
      />
    </View>
  );
}

function parseQuando(text: string): string {
  const d = new Date(text);
  if (!isNaN(d.getTime())) return d.toISOString();
  const now = new Date();
  now.setDate(now.getDate() + 3);
  now.setHours(21, 0, 0, 0);
  return now.toISOString();
}

const styles = StyleSheet.create({
  title: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, color: Colors.chalk, letterSpacing: 0.5, marginTop: 6 },
  lead: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted, marginBottom: 16 },
  field: { marginBottom: 13 },
  label: { fontFamily: FontFamily.bodySemiBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: Colors.muted, marginBottom: 7 },
  chips: { flexDirection: 'row', gap: 8 },
  error: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.red, marginBottom: 12 },
});
