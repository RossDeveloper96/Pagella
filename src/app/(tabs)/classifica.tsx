import { View, Text, ScrollView, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { TopBar } from '@/components/layout/TopBar';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Avatar } from '@/components/ui/Avatar';
import { TrophyIcon } from '@/components/icons';
import { useClassifica } from '@/hooks/useClassifica';
import { Colors, voteColor } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export default function ClassificaScreen() {
  const { rows, loading } = useClassifica();
  const top3 = rows.slice(0, 3);
  const rest = rows.slice(3);

  if (loading) {
    return (
      <View style={styles.container}>
        <TopBar />
        <ActivityIndicator size="large" color={Colors.green} style={{ marginTop: 60 }} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Eyebrow label="Classifica del paese" count="media voto" />

        {top3.length >= 3 && (
          <View style={styles.podium}>
            {[top3[1], top3[0], top3[2]].map((p, idx) => {
              const rank = idx === 1 ? 1 : idx === 0 ? 2 : 3;
              const isFirst = rank === 1;
              return (
                <Pressable key={p.id} style={[styles.pod, isFirst && styles.podFirst]}>
                  <View style={styles.rankRow}>
                    {isFirst && <TrophyIcon size={13} color={Colors.gold} />}
                    <Text style={[styles.rankText, isFirst && { color: Colors.gold }]}>{rank}°</Text>
                  </View>
                  <Avatar name={p.nome} photo={p.foto_url} size={isFirst ? 64 : 54} index={rows.indexOf(p)} />
                  <Text style={styles.podNm} numberOfLines={1}>{p.nickname ?? p.nome.split(' ')[0]}</Text>
                  <Text style={[styles.podMd, { color: voteColor(p.media) }]}>{p.media.toFixed(1)}</Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {rest.map((p, i) => (
          <Pressable key={p.id} style={styles.lbrow}>
            <Text style={styles.pos}>{i + 4}</Text>
            <Avatar name={p.nome} photo={p.foto_url} size={40} index={rows.indexOf(p)} />
            <View style={styles.info}>
              <Text style={styles.nm}>{p.nome}</Text>
              <Text style={styles.sub}>
                {p.ruolo ?? 'Giocatore'} · {p.partite} partite
              </Text>
            </View>
            <Text style={[styles.lbMd, { color: voteColor(p.media) }]}>{p.media.toFixed(1)}</Text>
          </Pressable>
        ))}

        {rows.length === 0 && (
          <Text style={styles.empty}>Nessun giocatore in classifica. Vota le pagelle dopo le partite.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 120 },

  podium: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginVertical: 8, marginHorizontal: 4 },
  pod: {
    flex: 1, backgroundColor: Colors.ink2, borderWidth: 1, borderColor: Colors.line,
    borderTopLeftRadius: 16, borderTopRightRadius: 16, borderBottomLeftRadius: 12, borderBottomRightRadius: 12,
    paddingVertical: 14, paddingHorizontal: 8, alignItems: 'center',
  },
  podFirst: { borderColor: 'rgba(244,183,64,0.5)', paddingTop: 26 },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 4, position: 'absolute', top: 8 },
  rankText: { fontFamily: FontFamily.displayExtraBold, fontSize: 13, color: Colors.muted },
  podNm: { fontFamily: FontFamily.bodyBold, fontSize: 12.5, color: Colors.chalk, marginTop: 8 },
  podMd: { fontFamily: FontFamily.displayExtraBold, fontSize: 26, lineHeight: 28, marginTop: 4 },

  lbrow: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, paddingHorizontal: 14,
    backgroundColor: Colors.ink2, borderWidth: 1, borderColor: Colors.line, borderRadius: 14, marginBottom: 8,
  },
  pos: { fontFamily: FontFamily.displayExtraBold, fontSize: 17, width: 22, textAlign: 'center', color: Colors.muted },
  info: { flex: 1, minWidth: 0 },
  nm: { fontFamily: FontFamily.bodyBold, fontSize: 14.5, color: Colors.chalk },
  sub: { fontFamily: FontFamily.body, fontSize: 11.5, color: Colors.muted, marginTop: 1 },
  lbMd: { fontFamily: FontFamily.displayExtraBold, fontSize: 25, lineHeight: 26 },

  empty: { textAlign: 'center', color: Colors.muted, fontSize: 13.5, padding: 30, fontFamily: FontFamily.body },
});
