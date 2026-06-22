import { useState, useCallback } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator, Share, Platform, Linking, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { TopBar } from '@/components/layout/TopBar';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Toast } from '@/components/ui/Toast';
import { Sheet } from '@/components/ui/Sheet';
import { Field } from '@/components/ui/Field';
import { BackIcon, PinIcon, ShuffleIcon, WhatsAppIcon, BarsIcon } from '@/components/icons';
import { useMatch } from '@/hooks/useMatch';
import { useMyGroup } from '@/hooks/useMyGroup';
import { useClassifica } from '@/hooks/useClassifica';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthProvider';
import { sorteggia, teamAvg } from '@/lib/sorteggio';
import { formatWhen, formatDate } from '@/lib/dateUtils';
import { Colors, voteColor } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export default function MatchDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const { match, teamA, teamB, unassigned, loading, refresh, avgForPlayer } = useMatch(id);
  const { isAdmin } = useMyGroup();
  const { rows: classificaRows } = useClassifica();
  const [toast, setToast] = useState<string | null>(null);
  const [scoreSheet, setScoreSheet] = useState(false);
  const [scoreA, setScoreA] = useState('');
  const [scoreB, setScoreB] = useState('');
  const [saving, setSaving] = useState(false);

  const handleConfirm = useCallback(async () => {
    if (!user || !id) return;
    await supabase
      .from('match_players')
      .update({ confermato: true })
      .eq('match_id', id)
      .eq('player_id', user.id);
    setToast('Ci sei! Confermato in rosa');
    refresh();
  }, [user, id, refresh]);

  const handleSorteggio = useCallback(async () => {
    if (!match) return;
    const confirmed = match.players.filter((p) => p.confermato);
    const ratings = new Map(classificaRows.map((r) => [r.id, r.media]));
    const playerRatings = confirmed.map((p) => ({ id: p.player_id, media: ratings.get(p.player_id) ?? null }));
    const { teamA: a, teamB: b } = sorteggia(playerRatings);

    for (const pid of a) {
      await supabase.from('match_players').update({ squadra: 'A' }).eq('match_id', match.id).eq('player_id', pid);
    }
    for (const pid of b) {
      await supabase.from('match_players').update({ squadra: 'B' }).eq('match_id', match.id).eq('player_id', pid);
    }

    const avgA = teamAvg(ratings, a);
    const avgB = teamAvg(ratings, b);
    setToast(`Squadre sorteggiate · media ${avgA.toFixed(1)} vs ${avgB.toFixed(1)}`);
    refresh();
  }, [match, classificaRows, refresh]);

  const handleEndMatch = useCallback(async () => {
    if (!match) return;
    setSaving(true);
    await supabase
      .from('matches')
      .update({
        status: 'finita',
        score_a: parseInt(scoreA, 10) || 0,
        score_b: parseInt(scoreB, 10) || 0,
      })
      .eq('id', match.id);
    setSaving(false);
    setScoreSheet(false);
    setToast('Partita conclusa, pagelle aperte');
    refresh();
  }, [match, scoreA, scoreB, refresh]);

  const handleShareWA = useCallback(async () => {
    if (!match) return;
    let text: string;
    if (match.status === 'programmata') {
      const confirmed = match.players.filter((p) => p.confermato).length;
      const total = match.players.length;
      text = `*Pagella* — nuova partita\nQuando: ${formatWhen(match.quando)}\nDove: ${match.luogo} · ${match.formato}\nConfermati: ${confirmed}/${total}`;
    } else {
      text = `*Pagelle* — ${match.luogo} (${formatDate(match.quando)})\nBianchi ${match.score_a ?? 0} – ${match.score_b ?? 0} Scuri`;
    }

    if (Platform.OS === 'web') {
      Linking.openURL(`https://wa.me/?text=${encodeURIComponent(text)}`);
    } else {
      await Share.share({ message: text });
    }
    setToast('Apro WhatsApp');
  }, [match]);

  if (loading || !match) {
    return (
      <View style={styles.container}>
        <TopBar />
        <ActivityIndicator size="large" color={Colors.green} style={{ marginTop: 60 }} />
      </View>
    );
  }

  const isUpcoming = match.status === 'programmata';
  const isFinita = match.status === 'finita';

  return (
    <View style={styles.container}>
      <TopBar />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()} style={styles.backlink}>
          <BackIcon size={16} color={Colors.muted} />
          <Text style={styles.backlinkText}>Partite</Text>
        </Pressable>

        {isUpcoming ? (
          <Card style={styles.heroCard}>
            <Text style={styles.heroWhen}>{formatWhen(match.quando)}</Text>
            <View style={styles.heroLocRow}>
              <PinIcon size={13} color={Colors.muted} />
              <Text style={styles.heroLoc}>{match.luogo} · {match.formato}</Text>
            </View>
            {!match.userConfirmed && match.userIsParticipant && (
              <Button label="Confermo, ci sono" onPress={handleConfirm} style={{ marginTop: 16 }} />
            )}
            {match.userConfirmed && (
              <Text style={styles.confirmedText}>Sei confermato</Text>
            )}
            <View style={styles.btnRow}>
              <Button label="WhatsApp" variant="wa" icon={<WhatsAppIcon size={17} />} style={{ flex: 1 }} onPress={handleShareWA} />
              {isAdmin && (
                <Button label="Sorteggia" variant="ghost" icon={<ShuffleIcon size={16} color={Colors.chalk} />} style={{ flex: 1 }} onPress={handleSorteggio} />
              )}
            </View>
            {isAdmin && (
              <Button label="Chiudi partita e inserisci risultato" variant="ghost" style={{ marginTop: 8 }} onPress={() => setScoreSheet(true)} />
            )}
          </Card>
        ) : (
          <View style={styles.hero}>
            <Text style={styles.heroLabel}>{match.luogo} · {formatDate(match.quando)}</Text>
            <View style={styles.heroScoreRow}>
              <Text style={styles.heroScore}>{match.score_a ?? 0}</Text>
              <Text style={styles.heroScoreDash}> – </Text>
              <Text style={styles.heroScore}>{match.score_b ?? 0}</Text>
            </View>
            <Text style={styles.heroTeams}>Bianchi vs Scuri</Text>
          </View>
        )}

        {isFinita && !match.userHasVoted && match.userIsParticipant && (
          <Button label="Dai le pagelle ai compagni →" variant="rosa" style={{ marginTop: 10 }} onPress={() => router.push(`/vote/${match.id}`)} />
        )}

        {isFinita && (
          <Button label="Condividi" variant="wa" icon={<WhatsAppIcon size={17} />} style={{ marginTop: 10 }} onPress={handleShareWA} />
        )}

        {(teamA.length > 0 || teamB.length > 0) && (
          <View style={styles.teamCols}>
            <TeamBlock
              label="Bianchi"
              dotColor={Colors.chalk}
              players={teamA}
              avgForPlayer={avgForPlayer}
              isUpcoming={isUpcoming}
            />
            <TeamBlock
              label="Scuri"
              dotColor={Colors.ink3}
              dotBorder
              players={teamB}
              avgForPlayer={avgForPlayer}
              isUpcoming={isUpcoming}
            />
          </View>
        )}

        {unassigned.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>
              {teamA.length > 0 ? 'Non assegnati' : 'Rosa'}
            </Text>
            {unassigned.map((p, i) => (
              <PlayerRow key={p.player_id} player={p} avg={isUpcoming ? null : avgForPlayer(p.player_id)} index={i} />
            ))}
          </>
        )}
      </ScrollView>

      <Sheet visible={scoreSheet} onClose={() => setScoreSheet(false)}>
        <Text style={styles.sheetTitle}>Risultato finale</Text>
        <Text style={styles.sheetLead}>Inserisci il punteggio per aprire le pagelle.</Text>
        <View style={styles.scoreFields}>
          <Field label="Bianchi" value={scoreA} onChangeText={setScoreA} placeholder="0" keyboardType="number-pad" />
          <Text style={styles.scoreDash}>–</Text>
          <Field label="Scuri" value={scoreB} onChangeText={setScoreB} placeholder="0" keyboardType="number-pad" />
        </View>
        <Button label={saving ? 'Salvo...' : 'Chiudi partita'} onPress={handleEndMatch} disabled={saving} />
      </Sheet>

      <Toast message={toast} onHide={() => setToast(null)} />
    </View>
  );
}

type TeamBlockProps = {
  label: string;
  dotColor: string;
  dotBorder?: boolean;
  players: { player_id: string; squadra: 'A' | 'B' | null; confermato: boolean; profile: any }[];
  avgForPlayer: (id: string) => number | null;
  isUpcoming: boolean;
};

function TeamBlock({ label, dotColor, dotBorder, players, avgForPlayer, isUpcoming }: TeamBlockProps) {
  const ratings = new Map<string, number | null>();
  players.forEach((p) => ratings.set(p.player_id, avgForPlayer(p.player_id)));
  const ids = players.map((p) => p.player_id);
  const avg = teamAvg(ratings, ids);

  return (
    <View style={styles.teamBlock}>
      <View style={styles.teamHead}>
        <View style={[styles.dot, { backgroundColor: dotColor }, dotBorder && styles.dotBorder]} />
        <Text style={styles.teamLabel}>{label}</Text>
        <View style={styles.teamAvgBox}>
          <BarsIcon size={11} color={Colors.muted} />
          <Text style={styles.teamAvgText}>{avg.toFixed(1)}</Text>
        </View>
      </View>
      {players.map((p, i) => (
        <PlayerRow key={p.player_id} player={p} avg={isUpcoming ? null : avgForPlayer(p.player_id)} index={i} />
      ))}
    </View>
  );
}

function PlayerRow({ player, avg, index }: { player: any; avg: number | null; index: number }) {
  const prof = player.profile;
  if (!prof) return null;

  return (
    <View style={styles.prow}>
      <Avatar name={prof.nome} photo={prof.foto_url} size={38} index={index} />
      <View style={styles.prowInfo}>
        <Text style={styles.prowNm}>{prof.nome}</Text>
        <Text style={styles.prowRole}>{prof.ruolo ?? 'Giocatore'}</Text>
      </View>
      {avg !== null && (
        <Text style={[styles.prowAvg, { color: voteColor(avg) }]}>{avg.toFixed(1)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 120 },

  backlink: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10 },
  backlinkText: { fontFamily: FontFamily.bodySemiBold, fontSize: 14, color: Colors.muted },

  heroCard: { alignItems: 'center', backgroundColor: Colors.ink2, paddingVertical: 20 },
  heroWhen: { fontFamily: FontFamily.displayExtraBold, fontSize: 26, color: Colors.chalk, letterSpacing: 0.4 },
  heroLocRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8 },
  heroLoc: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted },
  confirmedText: { fontFamily: FontFamily.bodyBold, fontSize: 13.5, color: Colors.green, marginTop: 14 },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 12, width: '100%' },

  hero: { alignItems: 'center', paddingVertical: 20 },
  heroLabel: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted },
  heroScoreRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  heroScore: { fontFamily: FontFamily.displayExtraBold, fontSize: 48, color: Colors.chalk, letterSpacing: 2 },
  heroScoreDash: { fontFamily: FontFamily.displayExtraBold, fontSize: 48, color: Colors.faint },
  heroTeams: { fontFamily: FontFamily.bodySemiBold, fontSize: 13, color: Colors.muted, marginTop: 6 },

  teamCols: { flexDirection: 'row', gap: 10, marginTop: 18 },
  teamBlock: { flex: 1 },
  teamHead: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 10 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  dotBorder: { borderWidth: 1, borderColor: Colors.muted },
  teamLabel: { fontFamily: FontFamily.displayBold, fontSize: 16, color: Colors.chalk, flex: 1 },
  teamAvgBox: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  teamAvgText: { fontFamily: FontFamily.displayBold, fontSize: 13, color: Colors.muted },

  sectionLabel: { fontFamily: FontFamily.displayBold, fontSize: 16, color: Colors.chalk, marginTop: 20, marginBottom: 10 },

  prow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.ink2, borderWidth: 1, borderColor: Colors.line,
    borderRadius: 14, padding: 10, paddingHorizontal: 12, marginBottom: 6,
  },
  prowInfo: { flex: 1, minWidth: 0 },
  prowNm: { fontFamily: FontFamily.bodyBold, fontSize: 13.5, color: Colors.chalk },
  prowRole: { fontFamily: FontFamily.body, fontSize: 11, color: Colors.muted, marginTop: 1 },
  prowAvg: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, lineHeight: 26 },

  sheetTitle: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, color: Colors.chalk, marginTop: 6 },
  sheetLead: { fontFamily: FontFamily.body, fontSize: 13, color: Colors.muted, marginBottom: 16 },
  scoreFields: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, marginBottom: 16 },
  scoreDash: { fontFamily: FontFamily.displayExtraBold, fontSize: 28, color: Colors.faint, marginBottom: 18 },
});
