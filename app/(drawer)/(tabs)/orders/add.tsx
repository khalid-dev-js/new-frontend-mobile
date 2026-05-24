import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export default function AddOrderScreen() {
  const [customer, setCustomer] = useState('');
  const [items, setItems] = useState('');
  const [total, setTotal] = useState('');
  const router = useRouter();

  const addOrder = () => {
    if (!customer || !items || !total) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    // Simulate add
    Alert.alert('Success', 'Order added (simulated)');
    router.back();
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Add Order</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="Customer Name"
        value={customer}
        onChangeText={setCustomer}
      />
      <TextInput
        style={styles.input}
        placeholder="Items (comma separated)"
        value={items}
        onChangeText={setItems}
      />
      <TextInput
        style={styles.input}
        placeholder="Total"
        value={total}
        onChangeText={setTotal}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.button} onPress={addOrder}>
        <ThemedText style={styles.buttonText}>Add Order</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginVertical: 8, borderRadius: 8 },
  button: { backgroundColor: '#28a745', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  buttonText: { color: 'white', fontSize: 16 },
});