import { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';

type Impact = {
  co2Kg: number;
  sharedKm: number;
  fuelLitres: number;
  updatedAt?: string;
};

const API_URL = process.env.EXPO_PUBLIC_M2R_API_URL;

function format(value: number, digits = 1) {
  return new Intl.NumberFormat('de-AT', { maximumFractionDigits: digits }).format(value);
}

/**
 * Globally visible environment strip.
 * It polls the configured M2R backend every 5 seconds.
 * It deliberately shows placeholders until real backend data is available.
 */
export function EnvironmentTicker() {
  const [impact, setImpact] = useState<Impact | null>(null);
  const [connected, setConnected] = useState(false);
  const [lastCheck, setLastCheck] = useState<Date | null>(null);

  useEffect(() => {
    let active = true;

    const refresh = async () => {
      setLastCheck(new Date());
      if (!API_URL) {
        if (active) setConnected(false);
        return;
      }
      try {
        const response = await fetch(`${API_URL.replace(/\\/$/, '')}/public/impact`);
        if (!response.ok) throw new Error('Backend response not OK');
        const data = await response.json();
        if (active && typeof data.co2Kg === 'number' &&
            typeof data.sharedKm === 'number' &&
            typeof data.fuelLitres === 'number') {
          setImpact(data);
          setConnected(true);
        } else {
          throw new Error('Invalid impact response');
        }
      } catch {
        if (active) setConnected(false);
      }
    };

    refresh();
    const timer = setInterval(refresh, 5000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <View style={styles.wrap} accessibilityLabel="M2R Umweltstatistik">
      <View style={styles.headingRow}>
        <Text style={styles.heading}>M2R · UMWELT LIVE</Text>
        <Text style={styles.status}>{connected ? 'LIVE' : 'VERBINDUNG AUSSTEHEND'}</Text>
      </View>
      <View style={styles.metrics}>
        <Metric label="CO₂ gespart" value={impact ? `${format(impact.co2Kg)} kg` : '—'} />
        <Metric label="Gemeinsam km" value={impact ? `${format(impact.sharedKm, 0)} km` : '—'} />
        <Metric label="Treibstoff gespart" value={impact ? `${format(impact.fuelLitres)} l` : '—'} />
      </View>
      <Text style={styles.updated}>
        {connected ? 'Aktualisierung alle 5 Sekunden' :
          (lastCheck ? 'Wartet auf echte Backend-Daten · Prüfung alle 5 Sekunden' : 'Wird verbunden …')}
      </Text>
    </View>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: '#123B52', paddingHorizontal: 12, paddingTop: 8, paddingBottom: 9 },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  heading: { color: '#FFFFFF', fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  status: { color: '#A8E8E2', fontSize: 9, fontWeight: '800' },
  metrics: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  metric: { flex: 1 },
  value: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  label: { color: '#C8DCE4', fontSize: 9, marginTop: 1 },
  updated: { color: '#A8C4CF', fontSize: 9, marginTop: 5 }
});
