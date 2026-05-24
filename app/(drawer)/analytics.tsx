import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function AnalyticsScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Analytics</ThemedText>
      <ThemedText style={styles.subtitle}>Key metrics and trends</ThemedText>

      <ScrollView style={{ marginTop: 16 }} contentContainerStyle={{ paddingBottom: 60 }}>
        <View style={styles.card}>
          <ThemedText style={styles.metric}>Orders Today</ThemedText>
          <ThemedText type="title" style={{ fontSize: 28 }}>128</ThemedText>
        </View>

        <View style={styles.card}>
          <ThemedText style={styles.metric}>Top Item</ThemedText>
          <ThemedText style={{ fontSize: 18, fontWeight: '700' }}>Classic Cheeseburger</ThemedText>
        </View>

        <View style={styles.card}>
          <ThemedText style={styles.metric}>Avg. Rating</ThemedText>
          <ThemedText style={{ fontSize: 18, fontWeight: '700' }}>4.8</ThemedText>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  subtitle: { color: '#6B7280', marginTop: 6 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  metric: { color: '#9CA3AF', marginBottom: 6 }
});
