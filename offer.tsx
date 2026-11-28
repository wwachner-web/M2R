import { useState } from 'react';
import { ScrollView, Text, TextInput, View, Pressable, StyleSheet, Alert } from 'react-native';
const C = { navy:'#123B52',teal:'#16A6A1',white:'#FFFFFF',muted:'#607985' };
export default function OfferRide() {
 const [from,setFrom]=useState(''); const [to,setTo]=useState(''); const [date,setDate]=useState(''); const [seats,setSeats]=useState('1');
 return <ScrollView contentContainerStyle={s.page}>
  <Text style={s.title}>Fahrt anbieten</Text>
  <Text style={s.sub}>Du bestimmst als Fahrer die maximale Anzahl deiner Mitfahrer.</Text>
  {[['Startort',from,setFrom],['Zielort',to,setTo],['Datum und Uhrzeit',date,setDate],['Freie Plätze',seats,setSeats]].map(([label,value,setter]: any)=><View style={s.field} key={label}><Text style={s.label}>{label}</Text><TextInput value={value} onChangeText={setter} style={s.input} placeholder={label} keyboardType={label==='Freie Plätze'?'number-pad':'default'}/></View>)}
  <Pressable style={s.button} onPress={()=>Alert.alert('M2R-Prototyp','Fahrtveröffentlichung wird im nächsten Schritt an die Datenbank angeschlossen.')}><Text style={s.buttonText}>Fahrt veröffentlichen</Text></Pressable>
  <Text style={s.note}>Dies ist noch eine Vorschau. Es werden noch keine echten Fahrten gespeichert.</Text>
 </ScrollView>;
}
const s=StyleSheet.create({page:{padding:22,paddingTop:55,gap:16,maxWidth:650,width:'100%',alignSelf:'center'},title:{fontSize:26,fontWeight:'900',color:C.navy},sub:{color:C.muted,lineHeight:21},field:{backgroundColor:C.white,borderWidth:1,borderColor:'#DCE7EB',borderRadius:12,padding:12,gap:5},label:{fontSize:12,fontWeight:'700',color:C.muted},input:{height:38,fontSize:16,color:C.navy},button:{backgroundColor:C.teal,padding:16,borderRadius:12,alignItems:'center'},buttonText:{color:C.white,fontWeight:'800'},note:{fontSize:12,color:C.muted}});
