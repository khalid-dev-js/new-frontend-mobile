import React, { useState, useEffect } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export default function EditOrderScreen() {
  const { id } = useLocalSearchParams();
  const [customer, setCustomer] = useState('');
  const [items, setItems] = useState('');
  const [total, setTotal] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Simulate fetch
    if (id === '1') {
      setCustomer('John Doe');
      setItems('Burger, Fries');
      setTotal('15');
    } else if (id === '2') {
      setCustomer('Jane Smith');
      setItems('Pizza');
      setTotal('15');
    }
  }, [id]);

  const updateOrder = () => {
    if (!customer || !items || !total) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    // Simulate update
    Alert.alert('Success', 'Order updated (simulated)');
    router.back();
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Edit Order</ThemedText>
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
      <TouchableOpacity style={styles.button} onPress={updateOrder}>
        <ThemedText style={styles.buttonText}>Update Order</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginVertical: 8, borderRadius: 8 },
  button: { backgroundColor: '#007bff', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  buttonText: { color: 'white', fontSize: 16 },
});