import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { createItem } from '@/services/itemService';

export default function AddMenuItemScreen() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const addItem = async () => {
    // Validation
    if (!name.trim()) {
      Alert.alert('Error', 'Name is required');
      return;
    }

    if (!price.trim()) {
      Alert.alert('Error', 'Price is required');
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum < 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Description is required');
      return;
    }

    setIsSaving(true);
    try {
      await createItem({
        name: name.trim(),
        price: priceNum,
        description: description.trim(),
        category: category.trim() || 'General',
      });

      Alert.alert('Success', 'Item added successfully!');
      router.back();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to add item');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Add Menu Item
      </ThemedText>

      <TextInput
        style={styles.input}
        placeholder="Item Name *"
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
        editable={!isSaving}
      />

      <TextInput
        style={styles.input}
        placeholder="Price (e.g., 500) *"
        placeholderTextColor="#999"
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        editable={!isSaving}
      />

      <TextInput
        style={styles.input}
        placeholder="Description *"
        placeholderTextColor="#999"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        editable={!isSaving}
      />

      <TextInput
        style={styles.input}
        placeholder="Category (optional)"
        placeholderTextColor="#999"
        value={category}
        onChangeText={setCategory}
        editable={!isSaving}
      />

      <TouchableOpacity
        style={[styles.button, isSaving && styles.buttonDisabled]}
        onPress={addItem}
        disabled={isSaving}
      >
        {isSaving ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color="white" size="small" />
            <ThemedText style={styles.buttonText}>Saving...</ThemedText>
          </View>
        ) : (
          <ThemedText style={styles.buttonText}>Add Item</ThemedText>
        )}
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginVertical: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});