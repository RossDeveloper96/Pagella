import { useState } from 'react';
import { View, Text, Pressable, Image, StyleSheet, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthProvider';
import { Avatar } from '@/components/ui/Avatar';
import { Field } from '@/components/ui/Field';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import type { Profile, Ruolo } from '@/types/database';

const ruoli: Ruolo[] = ['Portiere', 'Difensore', 'Centrocampista', 'Attaccante'];

type Props = {
  profile: Profile;
  onSaved: () => void;
  onCancel: () => void;
};

export function EditProfileForm({ profile, onSaved, onCancel }: Props) {
  const { user } = useAuth();
  const [nome, setNome] = useState(profile.nome);
  const [nickname, setNickname] = useState(profile.nickname ?? '');
  const [ruolo, setRuolo] = useState<Ruolo>(profile.ruolo ?? 'Attaccante');
  const [numero, setNumero] = useState(profile.numero?.toString() ?? '');
  const [eta, setEta] = useState(profile.eta?.toString() ?? '');
  const [photoUri, setPhotoUri] = useState<string | null>(profile.foto_url);
  const [newPhoto, setNewPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]) {
      setNewPhoto(result.assets[0].uri);
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!user || !nome.trim()) return;
    setLoading(true);
    setError('');

    let fotoUrl = profile.foto_url;

    if (newPhoto) {
      const ext = newPhoto.split('.').pop()?.toLowerCase() ?? 'jpg';
      const path = `${user.id}/avatar.${ext}`;

      if (Platform.OS === 'web') {
        const response = await fetch(newPhoto);
        const blob = await response.blob();
        const { error: upErr } = await supabase.storage
          .from('avatars')
          .upload(path, blob, { upsert: true, contentType: `image/${ext}` });
        if (upErr) { setError(upErr.message); setLoading(false); return; }
      } else {
        const formData = new FormData();
        formData.append('file', { uri: newPhoto, name: `avatar.${ext}`, type: `image/${ext}` } as any);
        const { error: upErr } = await supabase.storage
          .from('avatars')
          .upload(path, formData, { upsert: true });
        if (upErr) { setError(upErr.message); setLoading(false); return; }
      }

      const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(path);
      fotoUrl = urlData.publicUrl + '?t=' + Date.now();
    }

    const { error: updateErr } = await supabase.from('profiles').update({
      nome: nome.trim(),
      nickname: nickname.trim() || nome.trim().split(' ')[0],
      ruolo,
      numero: numero ? parseInt(numero, 10) : null,
      eta: eta ? parseInt(eta, 10) : null,
      foto_url: fotoUrl,
    }).eq('id', user.id);

    setLoading(false);
    if (updateErr) {
      setError(updateErr.message);
    } else {
      onSaved();
    }
  };

  return (
    <View>
      <Text style={styles.title}>Modifica profilo</Text>
      <Text style={styles.lead}>Aggiorna i tuoi dati: li vede il gruppo.</Text>

      <View style={styles.photoSection}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photoPreview} />
        ) : (
          <Avatar name={nome} size={76} index={6} />
        )}
        <Button label="Cambia foto" variant="ghost" style={styles.photoBtn} onPress={pickImage} />
      </View>

      <Field label="Nome" value={nome} onChangeText={setNome} placeholder="es. Mario Rossi" />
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
      <Button label={loading ? 'Salvo...' : 'Salva profilo'} onPress={handleSave} disabled={loading || !nome.trim()} />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, color: Colors.chalk, letterSpacing: 0.5, marginTop: 6 },
  lead: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted, marginBottom: 16 },
  photoSection: { alignItems: 'center', gap: 11, marginBottom: 6 },
  photoPreview: { width: 76, height: 76, borderRadius: 38, borderWidth: 3, borderColor: Colors.ink3 },
  photoBtn: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 13 },
  field: { marginBottom: 13 },
  label: { fontFamily: FontFamily.bodySemiBold, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: Colors.muted, marginBottom: 7 },
  chips: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  error: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.red, marginBottom: 12 },
});
