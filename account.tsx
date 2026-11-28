import { ScrollView, Text, TextInput, View, Pressable, StyleSheet, Alert } from 'react-native';
const C={navy:'#123B52',teal:'#16A6A1',white:'#FFFFFF',muted:'#607985'};
export default function Account(){
 return <ScrollView contentContainerStyle={s.page}>
  <Text style={s.title}>Willkommen bei M2R</Text>
  <Text style={s.sub}>Die Registrierung wird für weltweiten Start vorbereitet.</Text>
  <View style={s.card}><Text style={s.heading}>Konto erstellen oder anmelden</Text>
   <Pressable style={s.social} onPress={()=>Alert.alert('Noch nicht verbunden','Google-Anmeldung wird nach Einrichtung des Authentifizierungsdienstes aktiviert.')}><Text style={s.socialText}>Weiter mit Google</Text></Pressable>
   <Pressable style={s.social} onPress={()=>Alert.alert('Noch nicht verbunden','Facebook-Anmeldung wird nach Einrichtung des Authentifizierungsdienstes aktiviert.')}><Text style={s.socialText}>Weiter mit Facebook</Text></Pressable>
   <Pressable style={s.social} onPress={()=>Alert.alert('Noch nicht verbunden','Apple-Anmeldung wird nach Einrichtung des Authentifizierungsdienstes aktiviert.')}><Text style={s.socialText}>Weiter mit Apple</Text></Pressable>
   <Text style={s.label}>E-Mail-Adresse</Text><TextInput placeholder="name@beispiel.com" keyboardType="email-address" autoCapitalize="none" style={s.input}/>
   <Text style={s.label}>Telefonnummer (Pflichtfeld)</Text><TextInput placeholder="+43 ..." keyboardType="phone-pad" style={s.input}/>
   <Text style={s.note}>Telefonnummer soll vor Nutzung per WhatsApp verifiziert werden. Diese Verbindung ist noch nicht eingerichtet.</Text>
  </View>
 </ScrollView>
}
const s=StyleSheet.create({page:{padding:22,paddingTop:55,gap:16,maxWidth:650,width:'100%',alignSelf:'center'},title:{fontSize:26,fontWeight:'900',color:C.navy},sub:{color:C.muted,lineHeight:21},card:{backgroundColor:C.white,padding:18,borderRadius:18,gap:12,borderWidth:1,borderColor:'#DCE7EB'},heading:{fontSize:19,fontWeight:'800',color:C.navy},social:{padding:13,borderRadius:10,borderWidth:1,borderColor:'#BFD1D8',alignItems:'center'},socialText:{fontWeight:'700',color:C.navy},label:{fontSize:12,fontWeight:'700',color:C.muted},input:{borderWidth:1,borderColor:'#DCE7EB',borderRadius:10,padding:12,color:C.navy},note:{fontSize:12,color:C.muted,lineHeight:18}});
