import { useState, useCallback, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { TopBar } from '@/components/layout/TopBar';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { Toast } from '@/components/ui/Toast';
import { CreateMatchForm } from '@/components/CreateMatchForm';
import { useMatches, type MatchWithMeta } from '@/hooks/useMatches';
import { setCreateMatchHandler } from '@/lib/createMatch';
import { formatWhen } from '@/lib/dateUtils';
import { formatoSlots } from '@/lib/sorteggio';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export default function PartiteScreen() {
  const { toVote, upcoming, archive, loading, refresh } = useMatches();
  const [createVisible, setCreateVisible] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setCreateMatchHandler(() => setCreateVisible(true));
    return () => setCreateMatchHandler(null);
  }, []);

  const handleCreated = useCallback(() => {
    setCreateVisible(false);
    setToast('Partita creata, rosa invitata');
    refresh();
  }, [refresh]);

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
        {toVote.length > 0 && (
          <>
            <Eyebrow label="Pagelle da dare" count={String(toVote.length)} />
            {toVote.map((m) => (
              <VoteCard key={m.id} match={m} />
            ))}
          </>
        )}

        {upcoming.length > 0 && (
          <>
            <Eyebrow label="Prossime partite" count={String(upcoming.length)} />
            {upcoming.map((m) => (
              <UpcomingCard key={m.id} match={m} />
            ))}
          </>
        )}

        {archive.length > 0 && (
          <>
            <Eyebrow label="Archivio" />
            {archive.map((m) => (
              <ArchiveCard key={m.id} match={m} />
            ))}
          </>
        )}

        {toVote.length === 0 && upcoming.length === 0 && archive.length === 0 && (
          <View style={styles.emptyWrap}>
            <Text style={styles.empty}>Nessuna partita ancora. Crea la prima!</Text>
            <Button label="Crea partita" onPress={() => setCreateVisible(true)} style={{ marginTop: 14 }} />
          </View>
        )}
      </ScrollView>

      <Sheet visible={createVisible} onClose={() => setCreateVisible(false)}>
        <CreateMatchForm onCreated={handleCreated} onCancel={() => setCreateVisible(false)} />
      </Sheet>

      <Toast message={toast} onHide={() => setToast(null)} />
    </View>
  );
}

function VoteCard({ match }: { match: MatchWithMeta }) {
  const names = match.players.slice(0, 4).map((p) => p.player_id);

  return (
    <Pressable onPress={() => router.push(`/match/${match.id}`)}>
      <Card>
        <View style={styles.row1}>
          <View style={{ flex: 1 }}>
            <Text style={styles.when}>{formatWhen(match.quando)}</Text>
            <Text style={styles.where}>{match.luogo} · {match.formato}</Text>
          </View>
          <Tag label="Da votare" variant="vote" />
        </View>
        <View style={styles.roster}>
          <Text style={styles.more}>{match.totalPlayers} giocatori</Text>
        </View>
        <Button label="Dai le pagelle →" variant="rosa" style={styles.voteBtn} onPress={() => router.push(`/vote/${match.id}`)} />
      </Card>
    </Pressable>
  );
}

function UpcomingCard({ match }: { match: MatchWithMeta }) {
  const slots = formatoSlots(match.formato);
  const pct = Math.round((match.confirmed / slots) * 100);

  return (
    <Pressable onPress={() => router.push(`/match/${match.id}`)}>
      <Card>
        <View style={styles.row1}>
          <View style={{ flex: 1 }}>
            <Text style={styles.when}>{formatWhen(match.quando)}</Text>
            <Text style={styles.where}>{match.luogo} · {match.formato}</Text>
          </View>
          <Tag label={`${match.formato.includes('11') ? '11v11' : match.formato.includes('7') ? '7v7' : '5v5'} · ${formatWhen(match.quando).split(' ')[0]}`} variant="up" />
        </View>
        <View style={styles.roster}>
          <Text style={styles.more}>{match.confirmed}/{slots} confermati</Text>
        </View>
        <ProgressBar percent={pct} />
      </Card>
    </Pressable>
  );
}

function ArchiveCard({ match }: { match: MatchWithMeta }) {
  return (
    <Pressable onPress={() => router.push(`/match/${match.id}`)}>
      <Card style={styles.archiveCard}>
        <View style={styles.row1}>
          <View style={{ flex: 1 }}>
            <Text style={styles.when}>{formatWhen(match.quando)}</Text>
            <Text style={styles.where}>{match.luogo} · {match.formato}</Text>
          </View>
          {match.score_a !== null && match.score_b !== null && (
            <View style={styles.score}>
              <Text style={styles.scoreNum}>{match.score_a}</Text>
              <Text style={styles.scoreVs}> – </Text>
              <Text style={styles.scoreNum}>{match.score_b}</Text>
            </View>
          )}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 120 },
  row1: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  when: { fontFamily: FontFamily.displayBold, fontSize: 21, letterSpacing: 0.4, color: Colors.chalk, lineHeight: 24 },
  where: { fontSize: 12.5, color: Colors.muted, marginTop: 5, fontFamily: FontFamily.body },
  roster: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  more: { fontSize: 12.5, color: Colors.muted, fontFamily: FontFamily.bodySemiBold },
  voteBtn: { marginTop: 12, paddingVertical: 11 },
  archiveCard: { marginBottom: 4 },
  score: { flexDirection: 'row', alignItems: 'center' },
  scoreNum: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, letterSpacing: 1, color: Colors.chalk },
  scoreVs: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, color: Colors.faint },
  emptyWrap: { alignItems: 'center', paddingTop: 40 },
  empty: { textAlign: 'center', color: Colors.muted, fontSize: 14, fontFamily: FontFamily.body },
});
