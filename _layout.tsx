import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { EnvironmentTicker } from '../src/environment';

export default function RootLayout() {
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <EnvironmentTicker />
      <View style={styles.content}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F6FAFC' } }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#123B52' },
  content: { flex: 1 }
});
