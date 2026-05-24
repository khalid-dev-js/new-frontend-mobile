import apiClient from './api';

export interface MenuItem {
  _id?: string;
  id?: string;
  name: string;
  price: number;
  description: string;
  category?: string;
  image?: string;
  rating?: number;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}

/**
 * Fetch all menu items from the backend
 */
export const getItems = async (): Promise<MenuItem[]> => {
  try {
    const response = await apiClient.get<MenuItem[]>('/items');
    // Handle both direct array response and nested data response
    const items = Array.isArray(response.data) ? response.data : response.data.data || [];
    return items.map((item) => ({
      ...item,
      // Map MongoDB _id to id for consistency
      id: item._id || item.id,
    }));
  } catch (error: any) {
    console.error('Error fetching items:', error.message);
    throw new Error(`Failed to fetch items: ${error.message}`);
  }
};

/**
 * Create a new menu item
 */
export const createItem = async (itemData: MenuItem): Promise<MenuItem> => {
  try {
    const response = await apiClient.post<MenuItem>('/items', {
      name: itemData.name,
      price: itemData.price,
      description: itemData.description,
      category: itemData.category || 'General',
    });

    const newItem = response.data;
    return {
      ...newItem,
      id: newItem._id || newItem.id,
    };
  } catch (error: any) {
    console.error('Error creating item:', error.message);
    throw new Error(`Failed to create item: ${error.message}`);
  }
};

/**
 * Update an existing menu item
 */
export const updateItem = async (id: string, itemData: MenuItem): Promise<MenuItem> => {
  try {
    const response = await apiClient.put<MenuItem>(`/items/${id}`, {
      name: itemData.name,
      price: itemData.price,
      description: itemData.description,
      category: itemData.category,
    });

    const updatedItem = response.data;
    return {
      ...updatedItem,
      id: updatedItem._id || updatedItem.id,
    };
  } catch (error: any) {
    console.error('Error updating item:', error.message);
    throw new Error(`Failed to update item: ${error.message}`);
  }
};

/**
 * Delete a menu item
 */
export const deleteItem = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/items/${id}`);
  } catch (error: any) {
    console.error('Error deleting item:', error.message);
    throw new Error(`Failed to delete item: ${error.message}`);
  }
};
