import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { BackIcon } from '@/components/icons';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';

export default function PrivacyScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()} style={styles.backlink}>
          <BackIcon size={16} color={Colors.muted} />
          <Text style={styles.backlinkText}>Indietro</Text>
        </Pressable>

        <Text style={styles.h1}>Privacy Policy</Text>
        <Text style={styles.updated}>Ultimo aggiornamento: 22 giugno 2026</Text>

        <Section title="1. Titolare del trattamento">
          L'app Pagella e gestita da un privato cittadino senza scopo di lucro.
          Per contatti: Griezman96@outlook.it
        </Section>

        <Section title="2. Dati raccolti">
          Raccogliamo solo i dati strettamente necessari al funzionamento dell'app:{'\n'}
          - Indirizzo email (per l'autenticazione via OTP){'\n'}
          - Nome, soprannome, ruolo, eta, numero di maglia (inseriti volontariamente){'\n'}
          - Foto profilo (caricata volontariamente){'\n'}
          - Voti e giudizi sulle pagelle delle partite
        </Section>

        <Section title="3. Finalita del trattamento">
          I dati sono utilizzati esclusivamente per:{'\n'}
          - Autenticazione e gestione del profilo{'\n'}
          - Organizzazione delle partite di calcetto{'\n'}
          - Calcolo delle classifiche e delle statistiche{'\n'}
          - Visualizzazione dei dati agli altri membri del gruppo
        </Section>

        <Section title="4. Condivisione dei dati">
          I dati non vengono venduti ne condivisi con terze parti per scopi di marketing.
          I dati del profilo e delle pagelle sono visibili solo ai membri del tuo gruppo.
          Utilizziamo Supabase (con server in UE) come infrastruttura tecnica.
        </Section>

        <Section title="5. Conservazione">
          I dati vengono conservati finche l'account e attivo. Puoi eliminare il tuo account
          in qualsiasi momento dalla sezione Profilo dell'app. L'eliminazione comporta la
          cancellazione permanente di tutti i tuoi dati.
        </Section>

        <Section title="6. Diritti dell'utente">
          Hai il diritto di:{'\n'}
          - Accedere ai tuoi dati personali{'\n'}
          - Rettificare i dati dal tuo profilo{'\n'}
          - Eliminare il tuo account e tutti i dati associati{'\n'}
          - Richiedere informazioni scrivendo a Griezman96@outlook.it
        </Section>

        <Section title="7. Sicurezza">
          I dati sono protetti tramite crittografia in transito (TLS) e a riposo.
          L'accesso al database e regolato da policy di sicurezza a livello di riga (RLS).
        </Section>
      </ScrollView>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.h2}>{title}</Text>
      <Text style={styles.body}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.ink },
  content: { paddingHorizontal: 20, paddingBottom: 80, maxWidth: 600, alignSelf: 'center', width: '100%' },

  backlink: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 14 },
  backlinkText: { fontFamily: FontFamily.bodySemiBold, fontSize: 14, color: Colors.muted },

  h1: { fontFamily: FontFamily.displayExtraBold, fontSize: 28, color: Colors.chalk, letterSpacing: 0.5, marginBottom: 4 },
  updated: { fontFamily: FontFamily.body, fontSize: 12, color: Colors.faint, marginBottom: 24 },

  section: { marginBottom: 20 },
  h2: { fontFamily: FontFamily.displayBold, fontSize: 17, color: Colors.chalk, marginBottom: 6 },
  body: { fontFamily: FontFamily.body, fontSize: 14, color: Colors.muted, lineHeight: 21 },
});
