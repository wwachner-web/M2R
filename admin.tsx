import { Link } from 'expo-router';
import { ScrollView, Text, View, StyleSheet, Pressable } from 'react-native';

const C = { navy: '#123B52', teal: '#16A6A1', blue: '#2878B8', white: '#FFFFFF', muted: '#607985', pale: '#E8F6F7' };

export default function Admin() {
  const adminEmail = process.env.EXPO_PUBLIC_M2R_ADMIN_EMAIL || 'Admin-E-Mail wird serverseitig konfiguriert';
  return (
    <ScrollView contentContainerStyle={s.page}>
      <Text style={s.kicker}>M2R · VERWALTUNG</Text>
      <Text style={s.title}>Administratorbereich</Text>
      <View style={s.notice}>
        <Text style={s.noticeTitle}>Alleiniger Administrator</Text>
        <Text style={s.body}>Der Verwaltungsbereich ist für den Betreiber von M2R vorgesehen.</Text>
        <Text style={s.email}>{adminEmail}</Text>
      </View>
      <Text style={s.section}>Verwaltungsübersicht</Text>
      {[
        ['Fahrten', 'Angebote, Buchungen und abgeschlossene Fahrten'],
        ['Nutzer', 'Fahrer- und Mitfahrer-Konten'],
        ['Einnahmen', 'Vermittlungsgebühren und Abrechnungen'],
        ['Sicherheit', 'SOS-Vorgänge und Beschwerden'],
        ['Umwelt', 'CO₂-, Kilometer- und Treibstoffeinsparung'],
        ['Länder', 'Sprachen und regionale Einstellungen']
      ].map(([title, detail]) => (
        <View key={title} style={s.item}>
          <Text style={s.itemTitle}>{title}</Text>
          <Text style={s.body}>{detail}</Text>
          <Text style={s.pending}>Backend-Anbindung noch ausständig</Text>
        </View>
      ))}
      <Text style={s.warning}>Sicherheitshinweis: Diese Vorschau ist noch nicht durch eine echte Anmeldung geschützt. Vor einem öffentlichen Start muss der Adminzugang serverseitig abgesichert werden. PayPal-Zugangsdaten oder Passwörter niemals in der App speichern.</Text>
      <Link href="/" asChild><Pressable style={s.button}><Text style={s.buttonText}>Zur Startseite</Text></Pressable></Link>
      <Text style={s.footer}>M2R · Entwicklungsstand 0.3 · Verwaltungsoberfläche in Vorbereitung</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { padding: 20, paddingTop: 28, paddingBottom: 40, gap: 14, maxWidth: 680, width: '100%', alignSelf: 'center' },
  kicker: { color: C.blue, fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  title: { color: C.navy, fontSize: 27, fontWeight: '900' },
  notice: { backgroundColor: C.navy, borderRadius: 18, padding: 18, gap: 7 },
  noticeTitle: { color: C.white, fontSize: 18, fontWeight: '900' },
  body: { color: C.muted, fontSize: 13, lineHeight: 19 },
  email: { color: '#A8E8E2', fontSize: 13, fontWeight: '700' },
  section: { color: C.navy, fontSize: 18, fontWeight: '900', marginTop: 4 },
  item: { backgroundColor: C.white, borderRadius: 14, borderWidth: 1, borderColor: '#E0EAEE', padding: 15, gap: 4 },
  itemTitle: { color: C.navy, fontSize: 16, fontWeight: '800' },
  pending: { color: C.blue, fontSize: 11, fontWeight: '800', marginTop: 3 },
  warning: { color: '#76541A', backgroundColor: '#FFF5DC', padding: 13, borderRadius: 12, fontSize: 12, lineHeight: 18 },
  button: { backgroundColor: C.teal, borderRadius: 12, padding: 14, alignItems: 'center' },
  buttonText: { color: C.white, fontWeight: '900' },
  footer: { color: C.muted, fontSize: 10, textAlign: 'center' }
});
