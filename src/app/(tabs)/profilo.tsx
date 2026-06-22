import { useState, useCallback } from 'react';
import { View, Text, ScrollView, Alert, Platform, ActivityIndicator, StyleSheet } from 'react-native';
import { TopBar } from '@/components/layout/TopBar';
import { Avatar } from '@/components/ui/Avatar';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { EditProfileForm } from '@/components/EditProfileForm';
import { AdminPanel } from '@/components/AdminPanel';
import { ShieldIcon } from '@/components/icons';
import { useAuth } from '@/lib/AuthProvider';
import { useProfile } from '@/hooks/useProfile';
import { useMyGroup } from '@/hooks/useMyGroup';
import { supabase } from '@/lib/supabase';
import { Colors, voteColor } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export default function ProfiloScreen() {
  const { user, signOut } = useAuth();
  const { profile, membership, stats, pagelle, loading, refresh } = useProfile();
  const { isOwner, isAdmin } = useMyGroup();
  const [editVisible, setEditVisible] = useState(false);
  const [adminVisible, setAdminVisible] = useState(false);

  const handleDeleteAccount = useCallback(() => {
    const doDelete = async () => {
      if (!user) return;
      await supabase.from('profiles').delete().eq('id', user.id);
      await signOut();
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Sei sicuro? Il tuo account e tutti i dati verranno eliminati permanentemente.')) {
        doDelete();
      }
    } else {
      Alert.alert(
        'Elimina account',
        'Sei sicuro? Il tuo account e tutti i dati verranno eliminati permanentemente.',
        [
          { text: 'Annulla', style: 'cancel' },
          { text: 'Elimina', style: 'destructive', onPress: doDelete },
        ],
      );
    }
  }, [user, signOut]);

  const handleSaved = useCallback(() => {
    setEditVisible(false);
    refresh();
  }, [refresh]);

  if (loading || !profile) {
    return (
      <View style={styles.container}>
        <TopBar />
        <ActivityIndicator size="large" color={Colors.green} style={{ marginTop: 60 }} />
      </View>
    );
  }

  const adminLabel = membership?.role === 'owner' ? 'Fondatore' : membership?.role === 'manager' ? 'Gestore' : null;

  return (
    <View style={styles.container}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.phead}>
          <Avatar name={profile.nome} photo={profile.foto_url} size={92} index={6} />
          <Text style={styles.h2}>{profile.nome}</Text>
          <Text style={styles.nick}>
            {profile.numero ? `#${profile.numero} · ` : ''}{profile.ruolo ?? 'Giocatore'}
          </Text>
          <Text style={styles.ageRole}>
            {profile.eta ? `${profile.eta} anni · ` : ''}sei tu
          </Text>
          {adminLabel && (
            <View style={styles.adminBadge}>
              <ShieldIcon size={12} color={Colors.gold} />
              <Text style={styles.adminText}>{adminLabel}</Text>
            </View>
          )}
          <View style={styles.actions}>
            <Button label="Modifica profilo" variant="ghost" style={styles.actionBtn} onPress={() => setEditVisible(true)} />
            {isAdmin && <Button label="Gestione gruppo" variant="primary" style={styles.actionBtn} onPress={() => setAdminVisible(true)} />}
          </View>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={[styles.statV, { color: voteColor(stats.media) }]}>
              {stats.media !== null ? stats.media.toFixed(1) : '—'}
            </Text>
            <Text style={styles.statL}>Media</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statV}>{stats.partite}</Text>
            <Text style={styles.statL}>Partite</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[styles.statV, { color: Colors.gold }]}>{stats.mvp}</Text>
            <Text style={styles.statL}>MVP</Text>
          </View>
        </View>

        <Eyebrow label="Ultime pagelle ricevute" />
        {pagelle.length === 0 ? (
          <Text style={styles.empty}>Nessuna pagella ancora. Gioca una partita per farti votare.</Text>
        ) : (
          pagelle.map((p) => (
            <View key={p.id} style={styles.pagella}>
              <Text style={[styles.pagellaV, { color: voteColor(p.voto) }]}>{p.voto.toFixed(1)}</Text>
              <View style={styles.pagellaTxt}>
                <Text style={styles.pagellaQ}>"{p.commento ?? 'Pagella senza commento.'}"</Text>
                <Text style={styles.pagellaBy}>— {(p.voter as any)?.nickname ?? 'Anonimo'}</Text>
              </View>
            </View>
          ))
        )}

        <Button label="Esci" variant="ghost" style={styles.logoutBtn} onPress={signOut} />
        <Button label="Elimina account" variant="ghost" style={styles.deleteBtn} onPress={handleDeleteAccount} />
      </ScrollView>

      <Sheet visible={editVisible} onClose={() => setEditVisible(false)}>
        <EditProfileForm profile={profile} onSaved={handleSaved} onCancel={() => setEditVisible(false)} />
      </Sheet>

      <Sheet visible={adminVisible} onClose={() => setAdminVisible(false)}>
        <AdminPanel />
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 120 },

  phead: { alignItems: 'center', paddingTop: 14, paddingBottom: 6 },
  h2: { fontFamily: FontFamily.displayExtraBold, fontSize: 30, color: Colors.chalk, marginTop: 14, letterSpacing: 0.5 },
  nick: { fontFamily: FontFamily.bodyBold, fontSize: 13, color: Colors.green, marginTop: 2 },
  ageRole: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted, marginTop: 6 },
  adminBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 12,
    backgroundColor: 'rgba(244,183,64,0.13)', paddingVertical: 4, paddingHorizontal: 11, borderRadius: 20,
  },
  adminText: { fontFamily: FontFamily.bodyBold, fontSize: 11.5, color: Colors.gold },
  actions: { flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap', justifyContent: 'center' },
  actionBtn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 13 },

  stats: { flexDirection: 'row', gap: 10, marginTop: 18, marginBottom: 6 },
  stat: {
    flex: 1, backgroundColor: Colors.ink2, borderWidth: 1, borderColor: Colors.line,
    borderRadius: 16, paddingVertical: 14, paddingHorizontal: 6, alignItems: 'center',
  },
  statV: { fontFamily: FontFamily.displayExtraBold, fontSize: 30, lineHeight: 30, color: Colors.chalk },
  statL: {
    fontFamily: FontFamily.bodySemiBold, fontSize: 10.5, letterSpacing: 1,
    textTransform: 'uppercase', color: Colors.muted, marginTop: 5,
  },

  empty: { textAlign: 'center', color: Colors.muted, fontSize: 13.5, padding: 30, fontFamily: FontFamily.body },

  pagella: {
    flexDirection: 'row', gap: 13, alignItems: 'center',
    backgroundColor: Colors.ink2, borderWidth: 1, borderColor: Colors.line,
    borderRadius: 16, padding: 13, paddingHorizontal: 15, marginBottom: 9,
  },
  pagellaV: { fontFamily: FontFamily.displayExtraBold, fontSize: 30, lineHeight: 30, width: 50, textAlign: 'center' },
  pagellaTxt: { flex: 1, minWidth: 0 },
  pagellaQ: { fontFamily: FontFamily.body, fontSize: 13, lineHeight: 18, color: Colors.chalk },
  pagellaBy: { fontFamily: FontFamily.body, fontSize: 11, color: Colors.muted, marginTop: 4 },

  logoutBtn: { marginTop: 20 },
  deleteBtn: { marginTop: 8, borderColor: Colors.red, opacity: 0.7 },
});
