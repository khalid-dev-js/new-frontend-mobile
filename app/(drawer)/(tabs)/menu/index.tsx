import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import ItemCard from '@/components/ItemCard';
import { useItems } from '@/hooks/useItems';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, ActivityIndicator, Dimensions, FlatList, RefreshControl, StyleSheet, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function MenuScreen() {
  const router = useRouter();
  const { items, isLoading, isDeleting, refreshItems, removeItem } = useItems();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Refresh items when screen is focused
  useFocusEffect(
    useCallback(() => {
      refreshItems();
    }, [refreshItems])
  );

  const handleEdit = (id: string) => {
    router.push(`/menu/${id}`);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your menu?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          onPress: async () => {
            setDeletingId(id);
            try {
              await removeItem(id);
              Alert.alert('Success', 'Item deleted successfully!');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to delete item');
            } finally {
              setDeletingId(null);
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refreshItems();
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <ItemCard
      item={item}
      index={index}
      onEdit={handleEdit}
      onDelete={handleDelete}
      isDeleting={deletingId === item.id}
    />
  );

  return (
    <LinearGradient
      colors={['#667EEA', '#764BA2']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <BlurView intensity={100} tint="dark" style={styles.header}>
        <ThemedView style={styles.headerContent}>
          <IconSymbol name="house.fill" size={32} color="#fff" />
          <ThemedText style={styles.headerTitle}>Our Menu</ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </ThemedText>
        </ThemedView>
      </BlurView>

      {isLoading && items.length === 0 ? (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#fff" />
          <ThemedText style={styles.loadingText}>Loading menu...</ThemedText>
        </View>
      ) : (
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id || item._id || Math.random().toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor="#fff"
            />
          }
          ListHeaderComponent={
            <Link href="/menu/add" asChild>
              <TouchableOpacity activeOpacity={0.9}>
                <LinearGradient
                  colors={['#FFD93D', '#FFB347']}
                  style={styles.addButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <IconSymbol name="plus.circle.fill" size={24} color="#fff" />
                  <ThemedText style={styles.addText}>Add New Item</ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            </Link>
          }
          ListEmptyComponent={
            <ThemedView style={styles.emptyContainer}>
              <IconSymbol name="fork.knife" size={64} color="#fff" />
              <ThemedText style={styles.emptyText}>No menu items yet</ThemedText>
              <ThemedText style={styles.emptySubtext}>Start by adding your first item!</ThemedText>
            </ThemedView>
          }
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },
  headerContent: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
    fontFamily: 'Anton',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  addButton: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  addText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    backgroundColor: 'transparent',
  },
  emptyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 8,
  },
});