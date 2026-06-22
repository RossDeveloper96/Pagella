import { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import * as AppleAuthentication from 'expo-apple-authentication';
import { Brand } from '@/components/layout/Brand';
import { Field } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/AuthProvider';
import { supabase } from '@/lib/supabase';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export default function LoginScreen() {
  const { signInWithOtp } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSend = async () => {
    if (!email.trim()) return;
    setLoading(true);
    setError('');
    const { error: err } = await signInWithOtp(email.trim());
    setLoading(false);
    if (err) {
      setError(err.message);
    } else {
      router.push({ pathname: '/(auth)/verify', params: { email: email.trim() } });
    }
  };

  const handleAppleSignIn = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      if (credential.identityToken) {
        setLoading(true);
        const { error: err } = await supabase.auth.signInWithIdToken({
          provider: 'apple',
          token: credential.identityToken,
        });
        setLoading(false);
        if (err) setError(err.message);
      }
    } catch (e: any) {
      if (e.code !== 'ERR_REQUEST_CANCELED') {
        setError('Accesso con Apple fallito');
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.inner}>
        <Brand />
        <Text style={styles.title}>Entra nel gruppo</Text>
        <Text style={styles.sub}>
          Inserisci la tua email. Riceverai un codice per accedere — niente password.
        </Text>
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="la-tua@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button
          label={loading ? 'Invio in corso...' : 'Invia codice'}
          onPress={handleSend}
          disabled={loading || !email.trim()}
        />

        {Platform.OS === 'ios' && (
          <View style={styles.appleWrap}>
            <Text style={styles.or}>oppure</Text>
            <AppleAuthentication.AppleAuthenticationButton
              buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
              buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
              cornerRadius={14}
              style={styles.appleBtn}
              onPress={handleAppleSignIn}
            />
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink, justifyContent: 'center' },
  inner: { paddingHorizontal: 28, maxWidth: 420, alignSelf: 'center', width: '100%' },
  title: {
    fontFamily: FontFamily.displayExtraBold, fontSize: 28, color: Colors.chalk,
    marginTop: 28, letterSpacing: 0.5,
  },
  sub: { fontFamily: FontFamily.body, fontSize: 14, color: Colors.muted, marginTop: 8, marginBottom: 24, lineHeight: 20 },
  error: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.red, marginBottom: 12 },
  appleWrap: { alignItems: 'center', marginTop: 20 },
  or: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.faint, marginBottom: 12 },
  appleBtn: { width: '100%', height: 50 },
});
