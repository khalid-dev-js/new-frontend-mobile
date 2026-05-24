import React, { useState } from 'react';
import { StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Link } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface Order {
  id: string;
  customer: string;
  items: string;
  total: number;
}

export default function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([
    { id: '1', customer: 'John Doe', items: 'Burger, Fries', total: 15 },
    { id: '2', customer: 'Jane Smith', items: 'Pizza', total: 15 },
  ]);

  const deleteOrder = (id: string) => {
    Alert.alert('Delete Order', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Delete', onPress: () => setOrders(orders => orders.filter(order => order.id !== id)) },
    ]);
  };

  const renderItem = ({ item }: { item: Order }) => (
    <ThemedView style={styles.item}>
      <ThemedView style={styles.itemContent}>
        <ThemedText type="subtitle">Order #{item.id}</ThemedText>
        <ThemedText>Customer: {item.customer}</ThemedText>
        <ThemedText>Items: {item.items}</ThemedText>
        <ThemedText>Total: ${item.total}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.actions}>
        <Link href={`/orders/${item.id}`} asChild>
          <TouchableOpacity style={styles.button}>
            <IconSymbol name="pencil" size={20} color="blue" />
          </TouchableOpacity>
        </Link>
        <TouchableOpacity style={styles.button} onPress={() => deleteOrder(item.id)}>
          <IconSymbol name="trash" size={20} color="red" />
        </TouchableOpacity>
      </ThemedView>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={orders}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <Link href="/orders/add" asChild>
            <TouchableOpacity style={styles.addButton}>
              <ThemedText style={styles.addText}>Add New Order</ThemedText>
            </TouchableOpacity>
          </Link>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  item: { flexDirection: 'row', padding: 16, marginVertical: 8, backgroundColor: '#f9f9f9', borderRadius: 8 },
  itemContent: { flex: 1 },
  actions: { flexDirection: 'row', alignItems: 'center' },
  button: { marginLeft: 16, padding: 8 },
  addButton: { backgroundColor: '#007bff', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
  addText: { color: 'white', fontSize: 16 },
});