import { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Field } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/AuthProvider';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export default function VerifyScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const { verifyOtp } = useAuth();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    if (!code.trim() || !email) return;
    setLoading(true);
    setError('');
    const { error: err } = await verifyOtp(email, code.trim());
    setLoading(false);
    if (err) {
      setError(err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>Controlla la mail</Text>
        <Text style={styles.sub}>
          Abbiamo inviato un codice a <Text style={styles.email}>{email}</Text>. Inseriscilo qui sotto.
        </Text>
        <Field
          label="Codice"
          value={code}
          onChangeText={setCode}
          placeholder="123456"
          keyboardType="number-pad"
          autoComplete="one-time-code"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button
          label={loading ? 'Verifico...' : 'Verifica'}
          onPress={handleVerify}
          disabled={loading || code.length < 6}
        />
        <Button
          label="Cambia email"
          variant="ghost"
          onPress={() => router.back()}
          style={{ marginTop: 12 }}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink, justifyContent: 'center' },
  inner: { paddingHorizontal: 28, maxWidth: 420, alignSelf: 'center', width: '100%' },
  title: { fontFamily: FontFamily.displayExtraBold, fontSize: 28, color: Colors.chalk, letterSpacing: 0.5 },
  sub: { fontFamily: FontFamily.body, fontSize: 14, color: Colors.muted, marginTop: 8, marginBottom: 24, lineHeight: 20 },
  email: { color: Colors.green, fontFamily: FontFamily.bodyBold },
  error: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.red, marginBottom: 12 },
});
