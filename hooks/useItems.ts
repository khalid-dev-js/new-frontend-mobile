import { useState, useEffect, useCallback } from 'react';
import { MenuItem, getItems, createItem, updateItem, deleteItem } from '@/services/itemService';

interface UseItemsReturn {
  items: MenuItem[];
  isLoading: boolean;
  isSaving: boolean;
  isDeleting: boolean;
  error: string | null;
  fetchItems: () => Promise<void>;
  addItem: (itemData: MenuItem) => Promise<void>;
  editItem: (id: string, itemData: MenuItem) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  refreshItems: () => Promise<void>;
}

/**
 * Custom hook for managing menu items
 * Handles fetching, creating, updating, and deleting items with loading states
 */
export const useItems = (): UseItemsReturn => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all items
  const fetchItems = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getItems();
      setItems(data);
    } catch (err: any) {
      setError(err.message);
      console.error('Failed to fetch items:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Add new item
  const addItem = useCallback(async (itemData: MenuItem) => {
    setIsSaving(true);
    setError(null);
    try {
      const newItem = await createItem(itemData);
      setItems((prevItems) => [...prevItems, newItem]);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsSaving(false);
    }
  }, []);

  // Update existing item
  const editItem = useCallback(async (id: string, itemData: MenuItem) => {
    setIsSaving(true);
    setError(null);
    try {
      const updatedItem = await updateItem(id, itemData);
      setItems((prevItems) =>
        prevItems.map((item) => (item.id === id ? updatedItem : item))
      );
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsSaving(false);
    }
  }, []);

  // Delete item
  const removeItem = useCallback(async (id: string) => {
    setIsDeleting(true);
    setError(null);
    try {
      await deleteItem(id);
      setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsDeleting(false);
    }
  }, []);

  // Refresh items
  const refreshItems = useCallback(async () => {
    await fetchItems();
  }, [fetchItems]);

  // Fetch items on mount
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return {
    items,
    isLoading,
    isSaving,
    isDeleting,
    error,
    fetchItems,
    addItem,
    editItem,
    removeItem,
    refreshItems,
  };
};
