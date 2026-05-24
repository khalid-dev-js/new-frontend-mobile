import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function MenuLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerLeft: () => (
          <TouchableOpacity onPress={() => router.push('/(drawer)')}>
            <IconSymbol name="line.horizontal.3" size={24} style={{ marginLeft: 16 }} />
          </TouchableOpacity>
        ),
      }}>
      <Stack.Screen name="index" options={{ title: 'Menu Items' }} />
      <Stack.Screen name="add" options={{ title: 'Add Item' }} />
      <Stack.Screen name="[id]" options={{ title: 'Edit Item' }} />
    </Stack>
  );
}