import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Toast } from '@/components/ui/Toast';
import { ShieldIcon } from '@/components/icons';
import { useAuth } from '@/lib/AuthProvider';
import { useMyGroup } from '@/hooks/useMyGroup';
import { useGroupMembers } from '@/hooks/useGroupMembers';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export function AdminPanel() {
  const { user } = useAuth();
  const { isOwner } = useMyGroup();
  const { admins, players, promote, demote } = useGroupMembers();
  const [toast, setToast] = useState<string | null>(null);

  const handlePromote = async (playerId: string, name: string) => {
    await promote(playerId);
    setToast(`${name} è ora Gestore`);
  };

  const handleDemote = async (playerId: string) => {
    await demote(playerId);
    setToast('Gestore rimosso');
  };

  return (
    <View>
      <Text style={styles.title}>Gestione gruppo</Text>
      <Text style={styles.lead}>Più amministratori, con poteri diversi.</Text>

      <Eyebrow label="Amministratori" />
      {admins.map((m) => {
        const isMe = m.player_id === user?.id;
        const label = m.role === 'owner' ? 'Fondatore' : 'Gestore';
        return (
          <View key={m.player_id} style={styles.row}>
            <Avatar name={m.profile.nome} photo={m.profile.foto_url} size={36} index={0} />
            <View style={styles.info}>
              <Text style={styles.nm}>{m.profile.nome}</Text>
              <Text style={styles.sub}>{label}</Text>
            </View>
            {m.role === 'owner' && isMe && <Text style={styles.ownerTag}>tu</Text>}
            {m.role === 'manager' && isOwner && (
              <Button label="Rimuovi" variant="ghost" style={styles.smBtn} onPress={() => handleDemote(m.player_id)} />
            )}
          </View>
        );
      })}

      {isOwner && players.length > 0 && (
        <>
          <Eyebrow label="Aggiungi un Gestore" />
          {players.map((m) => (
            <View key={m.player_id} style={styles.row}>
              <Avatar name={m.profile.nome} photo={m.profile.foto_url} size={36} index={1} />
              <View style={styles.info}>
                <Text style={styles.nm}>{m.profile.nome}</Text>
                <Text style={styles.sub}>Giocatore</Text>
              </View>
              <Button label="Promuovi" variant="sm" style={styles.smBtn} onPress={() => handlePromote(m.player_id, m.profile.nickname ?? m.profile.nome)} />
            </View>
          ))}
        </>
      )}

      <Eyebrow label="Chi può fare cosa" />
      <PermCard title="Fondatore — controllo totale" desc="Membri e admin, partite, risultati, impostazioni del gruppo." />
      <PermCard title="Gestore — organizza" desc="Crea partite, sorteggia squadre, inserisce i risultati. Non gestisce gli admin." />
      <PermCard title="Giocatore" desc="Conferma la presenza, vota le pagelle, modifica il proprio profilo." />

      <Toast message={toast} onHide={() => setToast(null)} />
    </View>
  );
}

function PermCard({ title, desc }: { title: string; desc: string }) {
  return (
    <View style={styles.perm}>
      <View style={styles.permHead}>
        <ShieldIcon size={12} color={Colors.gold} />
        <Text style={styles.permTitle}>{title}</Text>
      </View>
      <Text style={styles.permDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, color: Colors.chalk, letterSpacing: 0.5, marginTop: 6 },
  lead: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted, marginBottom: 12 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: Colors.line,
  },
  info: { flex: 1, minWidth: 0 },
  nm: { fontFamily: FontFamily.bodyBold, fontSize: 14, color: Colors.chalk },
  sub: { fontFamily: FontFamily.body, fontSize: 11.5, color: Colors.muted, marginTop: 1 },
  ownerTag: {
    fontFamily: FontFamily.bodySemiBold, fontSize: 11, color: Colors.gold,
    backgroundColor: 'rgba(244,183,64,0.13)', paddingVertical: 3, paddingHorizontal: 10, borderRadius: 20,
  },
  smBtn: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 12 },
  perm: {
    backgroundColor: Colors.ink2, borderWidth: 1, borderColor: Colors.line,
    borderRadius: 14, padding: 13, marginBottom: 8,
  },
  permHead: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 5 },
  permTitle: { fontFamily: FontFamily.bodyBold, fontSize: 13, color: Colors.chalk },
  permDesc: { fontFamily: FontFamily.body, fontSize: 12, color: Colors.muted, lineHeight: 17 },
});
