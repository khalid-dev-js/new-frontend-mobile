import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function OrdersLayout() {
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
      <Stack.Screen name="index" options={{ title: 'Orders' }} />
      <Stack.Screen name="add" options={{ title: 'Add Order' }} />
      <Stack.Screen name="[id]" options={{ title: 'Edit Order' }} />
    </Stack>
  );
}