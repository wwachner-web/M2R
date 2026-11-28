# M2R – Entwicklungsstand 0.3

Dies ist ein **App-Prototyp** auf Basis von Expo / React Native. Er ist noch keine produktionsfertige Mitfahrplattform.

## Neu in Version 0.3
- Umweltleiste ist im App-Layout dauerhaft sichtbar (auf allen Routen).
- Die App fragt alle 5 Sekunden den konfigurierten Backend-Endpunkt `GET /public/impact` ab.
- Erwartete Antwort:
  ```json
  {
    "co2Kg": 125.4,
    "sharedKm": 1830,
    "fuelLitres": 52.7
  }
  ```
- Ohne Backend zeigt die App bewusst Striche statt erfundener Umweltwerte.
- Erste Verwaltungsübersicht für den alleinigen Betreiber.
- EAS-Konfiguration für einen internen Android-APK-Testbuild.

## Noch NICHT umgesetzt
- Kein Backend, keine zentrale Datenbank und daher noch keine echten Live-Umweltwerte.
- Kein echter, geschützter Admin-Login. Die Admin-Seite ist derzeit nur eine Vorschau und darf nicht öffentlich als gesicherter Adminbereich eingesetzt werden.
- Keine echte Nutzerregistrierung, Fahrtensuche, Buchung, Matching, Chat, WhatsApp-Verifizierung, SOS-Verarbeitung oder Push-Mitteilungen.
- Keine PayPal-Zahlungsabwicklung. PayPal-Konto-E-Mail allein stellt keine technische Zahlungsanbindung her.
- Keine produktive Abrechnung der beidseitigen M2R-Gebühr.
- Keine App-Store-Freigabe oder rechtliche Prüfung für einen weltweiten Start.

## Voraussetzungen
- Node.js (LTS)
- Expo-Konto für EAS Build
- Android-Gerät zum Testen

## Lokal starten
```bash
npm install
npx expo start
```

## Android-APK erstellen
1. Im Projektordner `npm install` ausführen.
2. Expo/EAS CLI installieren bzw. starten: `npx eas-cli login`
3. Einmalig das Projekt bei EAS konfigurieren: `npx eas-cli build:configure`
4. APK-Build starten: `npx eas-cli build --platform android --profile preview`

Die Datei `eas.json` definiert dafür einen internen APK-Build. Der Build wird auf der Expo-Build-Infrastruktur ausgeführt. Dafür ist eine Anmeldung und Zustimmung des Projektbetreibers erforderlich.

## Konfiguration für das Backend
Vor dem Start mit echten Daten müssen in der Build-Umgebung gesetzt werden:
- `EXPO_PUBLIC_M2R_API_URL`: HTTPS-Basisadresse des M2R-Backends
- `EXPO_PUBLIC_M2R_ADMIN_EMAIL`: optionale Anzeigeadresse im Admin-Prototyp

Wichtig: `EXPO_PUBLIC_*`-Variablen sind in einer mobilen App nicht geheim. Admin-Berechtigungen müssen immer serverseitig geprüft werden. Keine PayPal-Passwörter, API-Secrets oder privaten Schlüssel in diese Variablen oder in die App schreiben.

## Nächster Entwicklungsschritt
Backend-Architektur und Datenschutz-/Sicherheitskonzept festlegen, anschließend Authentifizierung, Rollenprüfung, Fahrten-Datenmodell und echte Umweltberechnung implementieren.
