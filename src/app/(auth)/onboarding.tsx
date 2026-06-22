import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Field } from '@/components/ui/Field';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/AuthProvider';
import { supabase } from '@/lib/supabase';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

const ruoli = ['Portiere', 'Difensore', 'Centrocampista', 'Attaccante'] as const;

export default function OnboardingScreen() {
  const { user } = useAuth();
  const [nome, setNome] = useState('');
  const [nickname, setNickname] = useState('');
  const [ruolo, setRuolo] = useState<string>('Attaccante');
  const [numero, setNumero] = useState('');
  const [eta, setEta] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    if (!nome.trim() || !user) return;
    setLoading(true);
    setError('');
    const { error: err } = await supabase.from('profiles').insert({
      id: user.id,
      nome: nome.trim(),
      nickname: nickname.trim() || nome.trim().split(' ')[0],
      ruolo,
      numero: numero ? parseInt(numero, 10) : null,
      eta: eta ? parseInt(eta, 10) : null,
    });
    setLoading(false);
    if (err) {
      setError(err.message);
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Il tuo profilo</Text>
      <Text style={styles.sub}>Presentati al gruppo. Potrai modificare tutto dopo.</Text>

      <Field label="Nome completo" value={nome} onChangeText={setNome} placeholder="es. Mario Rossi" />
      <Field label="Soprannome" value={nickname} onChangeText={setNickname} placeholder="es. Mario" />
      <View style={styles.field}>
        <Text style={styles.label}>Ruolo</Text>
        <View style={styles.chips}>
          {ruoli.map((r) => (
            <Chip key={r} label={r} selected={ruolo === r} onPress={() => setRuolo(r)} />
          ))}
        </View>
      </View>
      <Field label="Numero di maglia" value={numero} onChangeText={setNumero} placeholder="es. 10" keyboardType="number-pad" />
      <Field label="Eta" value={eta} onChangeText={setEta} placeholder="es. 28" keyboardType="number-pad" />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button
        label={loading ? 'Salvo...' : 'Entra nel gruppo'}
        onPress={handleSave}
        disabled={loading || !nome.trim()}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink },
  content: { paddingHorizontal: 28, paddingTop: 60, paddingBottom: 40, maxWidth: 420, alignSelf: 'center', width: '100%' },
  title: { fontFamily: FontFamily.displayExtraBold, fontSize: 28, color: Colors.chalk, letterSpacing: 0.5 },
  sub: { fontFamily: FontFamily.body, fontSize: 14, color: Colors.muted, marginTop: 8, marginBottom: 24, lineHeight: 20 },
  field: { marginBottom: 13 },
  label: { fontFamily: FontFamily.bodySemiBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: Colors.muted, marginBottom: 7 },
  chips: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  error: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.red, marginBottom: 12 },
});
