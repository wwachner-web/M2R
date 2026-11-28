import { useMemo, useState } from 'react';
import { Link } from 'expo-router';
import { ScrollView, Text, TextInput, View, Pressable, StyleSheet } from 'react-native';
import { calculateFare, formatEuro } from '../src/pricing';
import { LANGUAGES } from '../src/i18n';

const C = { navy: '#123B52', teal: '#16A6A1', blue: '#2878B8', pale: '#E8F6F7', white: '#FFFFFF', muted: '#607985' };
export default function Home() {
  const [km, setKm] = useState('42');
  const [language, setLanguage] = useState('de');
  const fare = useMemo(() => {
    const n = Number(km.replace(',', '.'));
    if (!km.trim() || !Number.isFinite(n) || n < 0) return null;
    return calculateFare(n);
  }, [km]);
  return <ScrollView contentContainerStyle={s.page}>
    <View style={s.header}>
      <View style={s.logo}><Text style={s.logoText}>M2R</Text></View>
      <Text style={s.tagline}>Gemeinsam fahren. Kosten sparen. CO₂ reduzieren.</Text>
      <Text style={s.small}>GLOBALER MITFAHR-MARKTPLATZ</Text>
    </View>
    <View style={s.hero}>
      <Text style={s.heroTitle}>Wohin möchtest du fahren?</Text>
      <Text style={s.heroSub}>Finde Mitfahrgelegenheiten oder biete freie Plätze an.</Text>
      <View style={s.field}><Text style={s.label}>Von</Text><TextInput placeholder="Startort eingeben" style={s.input}/></View>
      <View style={s.field}><Text style={s.label}>Nach</Text><TextInput placeholder="Zielort eingeben" style={s.input}/></View>
      <Pressable style={s.primary}><Text style={s.primaryText}>Fahrten suchen</Text></Pressable>
      <Text style={s.demoNote}>Vorschau – Fahrtsuche wird im nächsten Backend-Schritt live verbunden.</Text>
    </View>
    <View style={s.card}>
      <Text style={s.cardTitle}>Tarif pro Mitfahrer</Text>
      <Text style={s.body}>Gib eine Strecke ein, um den vereinbarten Grundtarif zu sehen.</Text>
      <Text style={s.label}>Entfernung in Kilometern</Text>
      <TextInput value={km} onChangeText={setKm} keyboardType="decimal-pad" style={s.kmInput}/>
      {fare?.kind === 'fixed' ? <View style={s.result}>
        <Text style={s.resultPrice}>{formatEuro(fare.passengerPriceEur)}</Text>
        <Text style={s.body}>Fahrpreis für Mitfahrer inklusive Gebühren.</Text>
        <Text style={s.body}>M2R: {formatEuro(fare.totalM2RRevenueEur)} je vermitteltem Mitfahrer (0,05 € Fahrer + 0,05 € Mitfahrer).</Text>
      </View> : fare?.kind === 'chat' ? <Text style={s.notice}>Über 250 km: Preisvereinbarung im Chat.</Text> : <Text style={s.notice}>Bitte eine gültige Entfernung eingeben.</Text>}
      <Text style={s.foot}>Derzeitige Tariflogik in EUR. Lokale Währungen und länderspezifische Regeln folgen in der Internationalisierung.</Text>
    </View>
    <View style={s.actions}>
      <Link href="/offer" asChild><Pressable style={s.secondary}><Text style={s.secondaryText}>Fahrt anbieten</Text></Pressable></Link>
      <Link href="/account" asChild><Pressable style={s.secondary}><Text style={s.secondaryText}>Konto / Anmeldung</Text></Pressable></Link>
    </View>
    <Link href="/admin" asChild><Pressable style={s.adminLink}><Text style={s.adminLinkText}>Administratorbereich</Text></Pressable></Link>
    <View style={s.card}>
      <Text style={s.cardTitle}>M2R in neun Sprachen</Text>
      <View style={s.langs}>{LANGUAGES.map(l=><Pressable key={l.code} onPress={()=>setLanguage(l.code)} style={[s.lang, language===l.code && s.langActive]}><Text style={[s.langText,language===l.code&&s.langTextActive]}>{l.label}</Text></Pressable>)}</View>
      <Text style={s.foot}>Sprachauswahl vorbereitet; vollständige Übersetzungen werden schrittweise ergänzt.</Text>
    </View>
    <View style={s.impact}><Text style={s.impactTitle}>Jede gemeinsame Fahrt zählt.</Text><Text style={s.body}>Die Umweltwerte werden nach Anschluss des zentralen Backends für alle Nutzer synchron angezeigt.</Text></View>
    <Text style={s.footer}>M2R · Entwicklungsstand 0.3 · Prototyp</Text>
  </ScrollView>;
}
const s = StyleSheet.create({
 page:{padding:20,paddingTop:52,paddingBottom:40,gap:16,maxWidth:680,width:'100%',alignSelf:'center'},
 header:{alignItems:'center',gap:7,marginBottom:4},logo:{backgroundColor:C.teal,borderRadius:18,paddingHorizontal:24,paddingVertical:10},logoText:{fontSize:30,fontWeight:'900',color:C.white,letterSpacing:2},tagline:{color:C.navy,fontSize:14,textAlign:'center'},small:{fontSize:10,letterSpacing:2,color:C.blue,fontWeight:'800'},
 hero:{backgroundColor:C.navy,borderRadius:22,padding:20,gap:12},heroTitle:{fontSize:23,fontWeight:'800',color:C.white},heroSub:{fontSize:14,color:'#D6E9F0',lineHeight:20},field:{backgroundColor:C.white,borderRadius:12,paddingHorizontal:12,paddingTop:8,paddingBottom:5},label:{fontSize:12,fontWeight:'700',color:C.muted},input:{height:34,color:C.navy,fontSize:16},primary:{backgroundColor:C.teal,padding:15,borderRadius:12,alignItems:'center'},primaryText:{color:C.white,fontWeight:'800',fontSize:16},demoNote:{fontSize:11,color:'#C2D8E0'},
 card:{backgroundColor:C.white,borderRadius:20,padding:18,gap:10,borderWidth:1,borderColor:'#E0EAEE'},cardTitle:{fontSize:19,fontWeight:'800',color:C.navy},body:{fontSize:14,color:C.muted,lineHeight:20},kmInput:{borderWidth:1,borderColor:'#C9DADF',borderRadius:10,padding:12,fontSize:18,color:C.navy},result:{backgroundColor:C.pale,borderRadius:12,padding:14,gap:4},resultPrice:{fontSize:28,fontWeight:'900',color:C.teal},notice:{color:C.blue,fontWeight:'700'},foot:{fontSize:11,color:C.muted},
 actions:{flexDirection:'row',gap:10},adminLink:{backgroundColor:'#E8F6F7',borderRadius:12,padding:13,alignItems:'center'},adminLinkText:{color:C.navy,fontWeight:'800'},secondary:{flex:1,borderWidth:1,borderColor:C.teal,borderRadius:12,padding:14,alignItems:'center'},secondaryText:{color:C.navy,fontWeight:'800'},langs:{flexDirection:'row',flexWrap:'wrap',gap:7},lang:{paddingHorizontal:10,paddingVertical:8,borderRadius:9,backgroundColor:'#F0F5F7'},langActive:{backgroundColor:C.teal},langText:{fontSize:12,color:C.navy},langTextActive:{color:C.white,fontWeight:'800'},
 impact:{backgroundColor:'#EAF4F8',borderRadius:18,padding:18,gap:6},impactTitle:{fontSize:18,fontWeight:'800',color:C.navy},footer:{fontSize:11,color:C.muted,textAlign:'center'}
});
