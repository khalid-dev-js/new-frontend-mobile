import React, { useState, useEffect } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { updateItem, MenuItem, getItems } from '@/services/itemService';

export default function EditMenuItemScreen() {
  const { id } = useLocalSearchParams();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Fetch item details
  useEffect(() => {
    const fetchItem = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Fetch all items and find the one with matching id
        const items = await getItems();
        const item = items.find((i) => i.id === id || i._id === id);

        if (item) {
          setName(item.name);
          setPrice(item.price.toString());
          setDescription(item.description);
          setCategory(item.category || '');
        } else {
          setError('Item not found');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load item');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchItem();
    }
  }, [id]);

  const handleUpdateItem = async () => {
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
      const itemData: MenuItem = {
        name: name.trim(),
        price: priceNum,
        description: description.trim(),
        category: category.trim() || 'General',
      };

      await updateItem(id as string, itemData);
      Alert.alert('Success', 'Item updated successfully!');
      router.back();
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to update item');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#ff6b35" />
          <ThemedText style={styles.loadingText}>Loading item...</ThemedText>
        </View>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.centerContent}>
          <ThemedText style={styles.errorText}>{error}</ThemedText>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.back()}
          >
            <ThemedText style={styles.buttonText}>Go Back</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Edit Menu Item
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
        onPress={handleUpdateItem}
        disabled={isSaving}
      >
        {isSaving ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color="white" size="small" />
            <ThemedText style={styles.buttonText}>Updating...</ThemedText>
          </View>
        ) : (
          <ThemedText style={styles.buttonText}>Update Item</ThemedText>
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
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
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
    backgroundColor: '#007bff',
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
  loadingText: {
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#ff0000',
  },
});