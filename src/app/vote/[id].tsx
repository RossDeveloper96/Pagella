import { useState, useCallback } from 'react';
import { View, Text, ScrollView, TextInput, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { TopBar } from '@/components/layout/TopBar';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { BackIcon } from '@/components/icons';
import { useMatch } from '@/hooks/useMatch';
import { useAuth } from '@/lib/AuthProvider';
import { supabase } from '@/lib/supabase';
import { Colors, voteColor } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import { Radius } from '@/constants/Layout';

const SCALE: number[] = [];
for (let n = 4; n <= 10; n++) {
  SCALE.push(n);
  if (n < 10) SCALE.push(n + 0.5);
}

export default function VoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const { match, loading } = useMatch(id);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const others = match?.players.filter((p) => p.player_id !== user?.id) ?? [];
  const allVoted = others.length > 0 && others.every((p) => scores[p.player_id] !== undefined);

  const setVote = useCallback((playerId: string, value: number) => {
    setScores((prev) => ({ ...prev, [playerId]: value }));
  }, []);

  const setComment = useCallback((playerId: string, text: string) => {
    setComments((prev) => ({ ...prev, [playerId]: text }));
  }, []);

  const handleConfirm = useCallback(async () => {
    if (!user || !match || !allVoted) return;
    setSubmitting(true);

    const rows = others.map((p) => ({
      match_id: match.id,
      voter_id: user.id,
      ratee_id: p.player_id,
      voto: scores[p.player_id],
      commento: comments[p.player_id]?.trim() || null,
    }));

    const { error } = await supabase.from('votes').insert(rows);

    setSubmitting(false);
    if (error) {
      setToast(error.message);
      return;
    }

    setToast('Pagelle salvate!');
    setTimeout(() => router.back(), 1200);
  }, [user, match, others, scores, comments, allVoted]);

  if (loading || !match) {
    return (
      <View style={styles.container}>
        <TopBar />
        <ActivityIndicator size="large" color={Colors.green} style={{ marginTop: 60 }} />
      </View>
    );
  }

  if (match.userHasVoted) {
    return (
      <View style={styles.container}>
        <TopBar />
        <View style={styles.center}>
          <Text style={styles.doneText}>Hai gia votato per questa partita.</Text>
          <Button label="Torna alle partite" variant="ghost" onPress={() => router.back()} style={{ marginTop: 16 }} />
        </View>
      </View>
    );
  }

  const done = Object.keys(scores).length;
  const total = others.length;

  return (
    <View style={styles.container}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()} style={styles.backlink}>
          <BackIcon size={16} color={Colors.muted} />
          <Text style={styles.backlinkText}>Annulla</Text>
        </Pressable>

        <Eyebrow
          label="Le tue pagelle"
          count={`${match.luogo} · ${match.score_a ?? 0}–${match.score_b ?? 0}`}
        />
        <Text style={styles.instructions}>
          Vota in decimi solo chi ha giocato con te. Una pagella a testa, con un giudizio breve.
        </Text>

        {others.map((p, i) => {
          const prof = p.profile;
          if (!prof) return null;
          const vote = scores[p.player_id];

          return (
            <View key={p.player_id} style={styles.voteCard}>
              <View style={styles.vcHead}>
                <Avatar name={prof.nome} photo={prof.foto_url} size={44} index={i} />
                <View style={styles.vcInfo}>
                  <Text style={styles.vcNm}>{prof.nome}</Text>
                  <Text style={styles.vcRole}>{prof.ruolo ?? 'Giocatore'}</Text>
                </View>
                <Text
                  style={[
                    styles.vcBig,
                    vote !== undefined ? { color: voteColor(vote) } : styles.vcBigEmpty,
                  ]}
                >
                  {vote !== undefined ? vote.toFixed(1) : '–'}
                </Text>
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scaleRow}>
                <View style={styles.pills}>
                  {SCALE.map((v) => {
                    const selected = vote === v;
                    const isHalf = v % 1 !== 0;
                    return (
                      <Pressable
                        key={v}
                        style={[
                          styles.pill,
                          isHalf && styles.pillHalf,
                          selected && { backgroundColor: voteColor(v) },
                        ]}
                        onPress={() => setVote(p.player_id, v)}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            isHalf && styles.pillHalfText,
                            selected && styles.pillSelText,
                          ]}
                        >
                          {isHalf ? v.toFixed(1) : v}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </ScrollView>

              <TextInput
                style={styles.comment}
                placeholder="Giudizio (facoltativo)"
                placeholderTextColor={Colors.faint}
                value={comments[p.player_id] ?? ''}
                onChangeText={(t) => setComment(p.player_id, t)}
                multiline
                numberOfLines={2}
                selectionColor={Colors.green}
              />
            </View>
          );
        })}

        <Button
          label={
            submitting
              ? 'Salvo...'
              : done < total
              ? `Conferma le pagelle (${done}/${total})`
              : 'Conferma le pagelle'
          }
          onPress={handleConfirm}
          disabled={!allVoted || submitting}
          style={{ marginTop: 6 }}
        />
        <View style={{ height: 40 }} />
      </ScrollView>

      <Toast message={toast} gold onHide={() => setToast(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 120 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  doneText: { fontFamily: FontFamily.bodyBold, fontSize: 16, color: Colors.chalk, textAlign: 'center' },

  backlink: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10 },
  backlinkText: { fontFamily: FontFamily.bodySemiBold, fontSize: 14, color: Colors.muted },
  instructions: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted, marginBottom: 14, marginHorizontal: 4 },

  voteCard: {
    backgroundColor: Colors.ink2,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
  },
  vcHead: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  vcInfo: { flex: 1, minWidth: 0 },
  vcNm: { fontFamily: FontFamily.bodyBold, fontSize: 14.5, color: Colors.chalk },
  vcRole: { fontFamily: FontFamily.body, fontSize: 11.5, color: Colors.muted, marginTop: 1 },
  vcBig: { fontFamily: FontFamily.displayExtraBold, fontSize: 32, lineHeight: 34, minWidth: 52, textAlign: 'right' },
  vcBigEmpty: { color: Colors.faint },

  scaleRow: { marginTop: 12, marginHorizontal: -4 },
  pills: { flexDirection: 'row', gap: 5, paddingHorizontal: 4 },
  pill: {
    width: 42,
    height: 38,
    borderRadius: Radius.sm,
    backgroundColor: Colors.ink3,
    borderWidth: 1,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillHalf: { width: 36 },
  pillText: { fontFamily: FontFamily.displayBold, fontSize: 15, color: Colors.muted },
  pillHalfText: { fontSize: 13 },
  pillSelText: { color: '#04140D' },

  comment: {
    backgroundColor: Colors.ink3,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    color: Colors.chalk,
    fontFamily: FontFamily.body,
    fontSize: 13,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 10,
    minHeight: 50,
    textAlignVertical: 'top',
  },
});
