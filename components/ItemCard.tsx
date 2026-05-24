import React, { useRef } from 'react';
import {
  Animated,
  Dimensions,
  Platform,
  Pressable,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { LinearGradient } from 'expo-linear-gradient';
import { MenuItem } from '@/services/itemService';

const { width } = Dimensions.get('window');

interface ItemCardProps {
  item: MenuItem;
  index: number;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

export default function ItemCard({
  item,
  index,
  onEdit,
  onDelete,
  isDeleting,
}: ItemCardProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const lift = useRef(new Animated.Value(0)).current;

  const onPressIn = () =>
    Animated.timing(scale, { toValue: 0.97, duration: 120, useNativeDriver: true }).start();

  const onPressOut = () =>
    Animated.timing(scale, { toValue: 1, duration: 160, useNativeDriver: true }).start();

  const onHoverIn = () => {
    if (Platform.OS === 'web')
      Animated.timing(lift, { toValue: -6, duration: 160, useNativeDriver: true }).start();
  };

  const onHoverOut = () => {
    if (Platform.OS === 'web')
      Animated.timing(lift, { toValue: 0, duration: 160, useNativeDriver: true }).start();
  };

  // Random gradient for visual variety
  const getRandomGradient = () => {
    const gradients = [
      ['#FF6B6B', '#FF8E53'],
      ['#4ECDC4', '#44B39C'],
      ['#FFD93D', '#FFB347'],
      ['#A8E6CF', '#3B8D78'],
      ['#FF9A9E', '#FECFEF'],
      ['#667EEA', '#764BA2'],
    ] as const;
    return gradients[index % gradients.length];
  };

  const priceColor = [
    '#FF6B6B',
    '#FF8E53',
    '#FFD93D',
    '#4ECDC4',
    '#A8E6CF',
    '#667EEA',
  ][index % 6];

  return (
    <Animated.View
      style={[
        styles.itemWrapper,
        { transform: [{ translateY: lift }, { scale }] },
      ]}
    >
      <LinearGradient
        colors={getRandomGradient()}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.itemGradient}
      >
        <Pressable
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          onHoverIn={onHoverIn}
          onHoverOut={onHoverOut}
          android_ripple={{ color: 'rgba(0,0,0,0.05)' }}
          opacity={isDeleting ? 0.5 : 1}
          disabled={isDeleting}
        >
          <ThemedView style={styles.item}>
            <ThemedView style={styles.itemContent}>
              <ThemedView style={styles.itemHeader}>
                <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                <ThemedView style={[styles.priceBadge, { backgroundColor: priceColor }]}>
                  <ThemedText style={styles.priceText}>
                    ${item.price}
                  </ThemedText>
                </ThemedView>
              </ThemedView>

              <ThemedText style={styles.itemDescription} numberOfLines={2}>
                {item.description}
              </ThemedText>

              {item.category && (
                <ThemedView style={styles.categoryBadge}>
                  <ThemedText style={styles.categoryText}>{item.category}</ThemedText>
                </ThemedView>
              )}
            </ThemedView>

            {/* Action Buttons */}
            <ThemedView style={styles.actions}>
              {/* Edit Button */}
              <TouchableOpacity
                style={styles.button}
                onPress={() => onEdit(item.id || '')}
                activeOpacity={0.7}
                disabled={isDeleting}
              >
                <LinearGradient
                  colors={['#667EEA', '#764BA2']}
                  style={styles.iconGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <IconSymbol name="pencil" size={18} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>

              {/* Delete Button */}
              <TouchableOpacity
                style={styles.button}
                onPress={() => onDelete(item.id || '')}
                activeOpacity={0.7}
                disabled={isDeleting}
              >
                <LinearGradient
                  colors={['#FF416C', '#FF4B2B']}
                  style={styles.iconGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <IconSymbol name="trash" size={18} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>
        </Pressable>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  itemWrapper: {
    marginBottom: 12,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  itemGradient: {
    borderRadius: 12,
    padding: 12,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemContent: {
    flex: 1,
    marginRight: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    color: '#fff',
  },
  priceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  priceText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  itemDescription: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 6,
  },
  categoryBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 10,
    overflow: 'hidden',
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
