import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React, { useRef, useState } from 'react';
import { Animated, FlatList, Modal, Pressable, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

const currencyOptions = ['USD', 'EUR', 'GBP', 'INR', 'JPY'];

export default function SettingsScreen() {
  const [openPicker, setOpenPicker] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [notifications, setNotifications] = useState(true);
  const [restaurantName, setRestaurantName] = useState('My Restaurant');
  const fade = useRef(new Animated.Value(0)).current;

  const openModal = () => {
    setOpenPicker(true);
    Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  };

  const closeModal = () => {
    Animated.timing(fade, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => setOpenPicker(false));
  };

  return (
    <ThemedView style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fade.interpolate({ inputRange: [0,1], outputRange: [1,1] }) }]}>
        <ThemedText type="title" style={styles.title}>Settings</ThemedText>
        <ThemedText style={styles.subtitle}>Configure how your restaurant behaves</ThemedText>
      </Animated.View>

      <View style={styles.form}>
        <Text style={styles.label}>Restaurant name</Text>
        <TextInput
          value={restaurantName}
          onChangeText={setRestaurantName}
          placeholder="Your restaurant name"
          style={styles.input}
          placeholderTextColor="#9AA4B2"
        />

        <Text style={styles.label}>Default currency</Text>
        <Pressable style={styles.select} onPress={openModal}>
          <ThemedText>{currency}</ThemedText>
          <IconSymbol name="chevron.down" size={18} color="#2C3E50" />
        </Pressable>

        <View style={styles.row}>
          <Text style={styles.label}>Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Dark mode</Text>
          <Switch value={false} onValueChange={() => {}} />
        </View>
      </View>

      <Modal transparent visible={openPicker} animationType="none">
        <Pressable style={styles.modalBg} onPress={closeModal} />
        <Animated.View style={[styles.modal, { transform: [{ translateY: fade.interpolate({ inputRange: [0,1], outputRange: [50,0] }) }], opacity: fade }] }>
          <FlatList
            data={currencyOptions}
            keyExtractor={(i) => i}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => { setCurrency(item); closeModal(); }}
              >
                <Text style={styles.modalText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </Animated.View>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { color: '#6B7280', marginTop: 6 },
  form: { marginTop: 8 },
  label: { fontSize: 14, color: '#374151', marginBottom: 8 },
  input: {
    backgroundColor: 'rgba(15,23,42,0.04)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  select: {
    backgroundColor: 'rgba(99,102,241,0.08)',
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  modal: { position: 'absolute', left: 20, right: 20, bottom: 40, backgroundColor: '#fff', borderRadius: 12, padding: 8, maxHeight: 260 },
  modalItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#EEF2F7' },
  modalText: { fontSize: 16 },
});