import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: 'https://picsum.photos/200' }} style={styles.avatar} />
        <ThemedText type="title" style={styles.name}>Restaurant Owner</ThemedText>
        <ThemedText style={styles.sub}>owner@restaurant.com</ThemedText>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
          <IconSymbol name="pencil" size={20} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#FF6B6B' }]} activeOpacity={0.8}>
          <IconSymbol name="share" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { alignItems: 'center', marginTop: 20 },
  avatar: { width: 96, height: 96, borderRadius: 48, marginBottom: 12 },
  name: { fontSize: 22, fontWeight: '700' },
  sub: { color: '#6B7280', marginTop: 4 },
  actions: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  actionCard: { backgroundColor: '#667EEA', width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginHorizontal: 8 },
});
