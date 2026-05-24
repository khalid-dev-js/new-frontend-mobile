import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AppColors, Theme } from '@/constants/theme';
import { useItems } from '@/hooks/useItems';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useFocusEffect } from 'expo-router';
import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
    PanResponder,
    LayoutAnimation,
    UIManager,
    Platform,
    ScrollView,
    Modal,
    Pressable,
    ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width, height } = Dimensions.get('window');

// --- Data Models ---
interface MenuItem {
  id?: string;
  _id?: string;
  name: string;
  price: number;
  rating?: number;
  image?: string;
  badge?: string;
  category?: string;
  description?: string;
}

interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  avatar: string;
  date: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string[];
}

interface Offer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  gradient: string[];
}

// --- Fake Data for Static Sections ---
const reviews: Review[] = [
  { id: '1', name: 'Victoria Chen', rating: 5, text: 'An exquisite dining experience. The ambiance and flavors are world-class.', avatar: '👩‍🍳', date: '2 days ago' },
  { id: '2', name: 'James Rodriguez', rating: 5, text: 'Best restaurant in the city. The Wagyu burger is life-changing!', avatar: '👨‍🍳', date: '1 week ago' },
  { id: '3', name: 'Emma Watson', rating: 4.5, text: 'Lovely atmosphere and delicious food. Will be back for the truffle risotto.', avatar: '👩', date: '2 weeks ago' },
  { id: '4', name: 'Marcus Lee', rating: 5, text: 'Impeccable service and attention to detail. Highly recommend.', avatar: '🧑', date: '3 weeks ago' },
];

const categories: Category[] = [
  { id: '1', name: 'Italian', icon: '🍝', color: ['#FF6B6B', '#FF8E53'] },
  { id: '2', name: 'American', icon: '🍔', color: ['#4ECDC4', '#44B39C'] },
  { id: '3', name: 'Seafood', icon: '🦞', color: ['#667EEA', '#764BA2'] },
  { id: '4', name: 'Dessert', icon: '🍰', color: ['#FFD93D', '#FFB347'] },
  { id: '5', name: 'Wine', icon: '🍷', color: ['#A8E6CF', '#3B8D78'] },
];

const offers: Offer[] = [
  { id: '1', title: '30% OFF', subtitle: 'On first online order', code: 'WELCOME30', gradient: ['#FF416C', '#FF4B2B'] },
  { id: '2', title: 'FREE DESSERT', subtitle: 'On orders above $50', code: 'SWEETDEAL', gradient: ['#11998E', '#38EF7D'] },
  { id: '3', title: 'BUY 2 GET 1', subtitle: 'On selected cocktails', code: 'HAPPYHOUR', gradient: ['#FC4A1A', '#F7B733'] },
];

// --- Helper Functions ---
const formatPrice = (price: number) => `$${price}`;

// --- Components ---

// Animated Featured Card with 3D tilt effect
function FeaturedItemCard({ item, index }: { item: MenuItem; index: number }) {
  const scale = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const shadow = useRef(new Animated.Value(0)).current;

  const onPressIn = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 0.96, friction: 5, tension: 200, useNativeDriver: true }),
      Animated.spring(rotate, { toValue: 0.5, friction: 6, tension: 200, useNativeDriver: true }),
      Animated.timing(shadow, { toValue: 1, duration: 100, useNativeDriver: false }),
    ]).start();
  };

  const onPressOut = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 5, tension: 200, useNativeDriver: true }),
      Animated.spring(rotate, { toValue: 0, friction: 6, tension: 200, useNativeDriver: true }),
      Animated.timing(shadow, { toValue: 0, duration: 150, useNativeDriver: false }),
    ]).start();
  };

  const rotateZ = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '2deg'],
  });

  const shadowOpacity = shadow.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 0.5],
  });

  const gradients = [
    ['#FF6B6B', '#FF8E53'],
    ['#4ECDC4', '#44B39C'],
    ['#FFD93D', '#FFB347'],
    ['#667eea', '#764ba2'],
    ['#A8E6CF', '#3B8D78'],
  ];

  return (
    <Animated.View
      style={[
        styles.featuredCardWrapper,
        {
          transform: [{ scale }, { rotateZ }],
          shadowOpacity,
          elevation: shadow,
        },
      ]}
    >
      <TouchableOpacity
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={0.95}
      >
        <LinearGradient
          colors={gradients[index % gradients.length]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.featuredCard}
        >
          <View style={styles.featuredCardContent}>
            <Animated.Text style={styles.featuredEmoji}>{item.image}</Animated.Text>
            <ThemedText style={styles.featuredName}>{item.name}</ThemedText>
            <View style={styles.ratingContainer}>
              <IconSymbol name="star.fill" size={14} color="#FFD700" />
              <ThemedText style={styles.ratingText}>{item.rating}</ThemedText>
            </View>
            <ThemedText style={styles.featuredPrice}>{formatPrice(item.price)}</ThemedText>
            {item.badge && (
              <LinearGradient
                colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                style={styles.badge}
              >
                <ThemedText style={styles.badgeText}>{item.badge}</ThemedText>
              </LinearGradient>
            )}
          </View>
          <TouchableOpacity style={styles.quickAddButton}>
            <IconSymbol name="plus.circle.fill" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Interactive Review Card
function ReviewCard({ review, onLike }: { review: Review; onLike: () => void }) {
  const [liked, setLiked] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleLike = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.3, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    setLiked(!liked);
    onLike();
  };

  return (
    <LinearGradient
      colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.02)']}
      style={styles.reviewCard}
    >
      <View style={styles.reviewHeader}>
        <View style={styles.reviewAvatarContainer}>
          <ThemedText style={styles.reviewAvatar}>{review.avatar}</ThemedText>
        </View>
        <View style={styles.reviewMeta}>
          <ThemedText style={styles.reviewName}>{review.name}</ThemedText>
          <View style={styles.reviewStars}>
            {[...Array(5)].map((_, i) => (
              <IconSymbol
                key={i}
                name={i < Math.floor(review.rating) ? 'star.fill' : 'star'}
                size={12}
                color={i < Math.floor(review.rating) ? '#FFD700' : '#555'}
              />
            ))}
            <ThemedText style={styles.reviewDate}>{review.date}</ThemedText>
          </View>
        </View>
      </View>
      <ThemedText style={styles.reviewText}>"{review.text}"</ThemedText>
      <View style={styles.reviewFooter}>
        <TouchableOpacity onPress={handleLike} style={styles.likeButton}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <IconSymbol
              name={liked ? 'heart.fill' : 'heart'}
              size={18}
              color={liked ? '#FF6B6B' : '#AAAAAA'}
            />
          </Animated.View>
          <ThemedText style={[styles.likeText, liked && styles.likedText]}>
            {liked ? 'Liked' : 'Helpful'}
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareReviewButton}>
          <IconSymbol name="square.and.arrow.up" size={16} color="#AAAAAA" />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

// Animated Category Grid Item
function CategoryItem({ category, index, onPress }: { category: Category; index: number; onPress: () => void }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.94, friction: 5, tension: 200, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 200, useNativeDriver: true }).start();
  };

  return (
    <Animated.View style={[styles.categoryItem, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={category.color}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.categoryGradient}
        >
          <ThemedText style={styles.categoryIcon}>{category.icon}</ThemedText>
          <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Offer Carousel Card
function OfferCard({ offer, index }: { offer: Offer; index: number }) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.97, friction: 5, tension: 200, useNativeDriver: true }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, friction: 5, tension: 200, useNativeDriver: true }).start();
  };

  const copyCode = () => {
    // In a real app, you'd copy to clipboard
    alert(`Coupon ${offer.code} copied!`);
  };

  return (
    <Animated.View style={[styles.offerCardWrapper, { transform: [{ scale }] }]}>
      <TouchableOpacity onPressIn={onPressIn} onPressOut={onPressOut} activeOpacity={0.95}>
        <LinearGradient
          colors={offer.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.offerCard}
        >
          <View>
            <ThemedText style={styles.offerTitle}>{offer.title}</ThemedText>
            <ThemedText style={styles.offerSubtitle}>{offer.subtitle}</ThemedText>
          </View>
          <TouchableOpacity style={styles.offerCodeButton} onPress={copyCode}>
            <ThemedText style={styles.offerCode}>{offer.code}</ThemedText>
            <IconSymbol name="doc.on.doc" size={14} color="#FFFFFF" />
          </TouchableOpacity>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Animated Search Bar
function AnimatedSearchBar({ onFocus }: { onFocus: () => void }) {
  const [isFocused, setIsFocused] = useState(false);
  const widthAnim = useRef(new Animated.Value(width - 32)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(widthAnim, {
      toValue: width - 20,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onFocus();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(widthAnim, {
      toValue: width - 32,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  return (
    <Animated.View style={[styles.searchContainer, { width: widthAnim }]}>
      <LinearGradient
        colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)']}
        style={styles.searchGradient}
      >
        <IconSymbol name="magnifyingglass" size={20} color="#FFFFFF80" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for dishes, cuisines..."
          placeholderTextColor="#FFFFFF80"
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        {!isFocused && (
          <TouchableOpacity>
            <IconSymbol name="mic.fill" size={20} color="#FFFFFF80" />
          </TouchableOpacity>
        )}
      </LinearGradient>
    </Animated.View>
  );
}

// Hero Section with Parallax Effect
function HeroSection({ scrollY }: { scrollY: Animated.Value }) {
  const translateY = scrollY.interpolate({
    inputRange: [-100, 0, 100],
    outputRange: [40, 0, -40],
    extrapolate: 'clamp',
  });

  const opacity = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [1, 0.6],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View style={[styles.heroContainer, { transform: [{ translateY }], opacity }]}>
      <LinearGradient
        colors={['#1A1A2E', '#16213E']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroBackground}
      >
        <BlurView intensity={60} tint="dark" style={styles.heroBlur}>
          <View style={styles.heroContent}>
            <Animated.Text style={[styles.heroEmoji, { transform: [{ scale: opacity }] }]}>
              🍽️
            </Animated.Text>
            <ThemedText style={styles.restaurantName}>AURA</ThemedText>
            <ThemedText style={styles.tagline}>Modern Gastronomy & Cocktail Bar</ThemedText>
            <View style={styles.heroStats}>
              <View style={styles.statItem}>
                <IconSymbol name="star.fill" size={14} color="#FFD700" />
                <ThemedText style={styles.statValue}>4.9</ThemedText>
                <ThemedText style={styles.statLabel}>(2.3k+ reviews)</ThemedText>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <IconSymbol name="clock.fill" size={14} color="#FFFFFF" />
                <ThemedText style={styles.statValue}>30-45</ThemedText>
                <ThemedText style={styles.statLabel}>min</ThemedText>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <IconSymbol name="dollarsign.circle.fill" size={14} color="#FFFFFF" />
                <ThemedText style={styles.statValue}>$$$</ThemedText>
                <ThemedText style={styles.statLabel}>Premium</ThemedText>
              </View>
            </View>
          </View>
        </BlurView>
      </LinearGradient>
    </Animated.View>
  );
}

// Interactive Quick Info Bar
function QuickInfoBar() {
  const [activeInfo, setActiveInfo] = useState(0);
  const infoItems = [
    { icon: 'truck.fast', label: 'Free Delivery', value: 'On orders $30+' },
    { icon: 'clock.badge.checkmark', label: 'Live Tracking', value: 'Real-time updates' },
    { icon: 'crown.fill', label: 'Premium Quality', value: 'Certified ingredients' },
  ];

  return (
    <View style={styles.quickInfoContainer}>
      {infoItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.infoCard, activeInfo === index && styles.infoCardActive]}
          onPress={() => setActiveInfo(index)}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={activeInfo === index ? ['#667EEA', '#764BA2'] : ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.02)']}
            style={styles.infoCardGradient}
          >
            <IconSymbol name={item.icon as any} size={24} color={activeInfo === index ? '#FFFFFF' : '#667EEA'} />
            <ThemedText style={[styles.infoLabel, activeInfo === index && styles.infoLabelActive]}>
              {item.label}
            </ThemedText>
            <ThemedText style={styles.infoValue}>{item.value}</ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// About Section with Expandable Text
function AboutSection() {
  const [expanded, setExpanded] = useState(false);
  const heightAnim = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    Animated.timing(heightAnim, {
      toValue: expanded ? 200 : 100,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [expanded]);

  return (
    <View style={styles.aboutWrapper}>
      <LinearGradient
        colors={['rgba(102,126,234,0.15)', 'rgba(118,75,162,0.05)']}
        style={styles.aboutCard}
      >
        <ThemedText style={styles.aboutTitle}>The AURA Experience</ThemedText>
        <Animated.View style={[styles.aboutContentContainer, { height: heightAnim }]}>
          <ThemedText style={styles.aboutText}>
            Nestled in the heart of the city, AURA offers a symphony of flavors curated by Michelin-starred chefs.
            Our philosophy blends traditional techniques with avant-garde presentations, creating an unforgettable
            culinary journey.
          </ThemedText>
          {expanded && (
            <ThemedText style={styles.aboutTextExpanded}>
              From our signature truffle risotto to the decadent chocolate lava, every dish tells a story of passion
              and precision. Join us for an evening where every bite is a celebration.
            </ThemedText>
          )}
        </Animated.View>
        <TouchableOpacity onPress={() => setExpanded(!expanded)} style={styles.expandButton}>
          <ThemedText style={styles.expandButtonText}>
            {expanded ? 'Read Less' : 'Read More'}
          </ThemedText>
          <IconSymbol name={expanded ? 'chevron.up' : 'chevron.down'} size={14} color="#667EEA" />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

// Bottom CTA with Animated Button
function BottomCTA() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.96, friction: 5, tension: 200, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 200, useNativeDriver: true }).start();
  };

  return (
    <Animated.View style={[styles.ctaWrapper, { transform: [{ scale: scaleAnim }] }]}>
      <Link href="/menu" asChild>
        <TouchableOpacity
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.95}
        >
          <LinearGradient
            colors={['#FF416C', '#FF4B2B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ctaButton}
          >
            <IconSymbol name="menucard.fill" size={22} color="#FFFFFF" />
            <ThemedText style={styles.ctaText}>EXPLORE FULL MENU</ThemedText>
            <IconSymbol name="arrow.right" size={18} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      </Link>
    </Animated.View>
  );
}

// --- Main HomeScreen Component ---
export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Fetch items from API
  const { items, isLoading } = useItems();

  // Refresh items when screen is focused
  useFocusEffect(
    useCallback(() => {
      // Items are automatically fetched by useItems hook
    }, [])
  );

  // Enable LayoutAnimation for iOS
  useEffect(() => {
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  const handleCategoryPress = (category: Category) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedCategory(selectedCategory === category.name ? null : category.name);
  };

  const handleItemPress = (item: MenuItem) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  // Filter items by selected category if available
  const filteredItems = selectedCategory && items.length > 0
    ? items.filter(item => item.category === selectedCategory)
    : items;

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        contentContainerStyle={styles.scrollContent}
      >
        <HeroSection scrollY={scrollY} />
        <AnimatedSearchBar onFocus={() => {}} />
        <QuickInfoBar />

        {/* Offers Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>Exclusive Offers</ThemedText>
            <TouchableOpacity>
              <ThemedText style={styles.seeAllLink}>View All</ThemedText>
            </TouchableOpacity>
          </View>
          <FlatList
            data={offers}
            renderItem={({ item, index }) => <OfferCard offer={item} index={index} />}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.offersList}
            snapToInterval={width - 80}
            decelerationRate="fast"
          />
        </View>

        {/* Categories Grid */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Discover by Category</ThemedText>
          <View style={styles.categoryGrid}>
            {categories.map((category, idx) => (
              <CategoryItem
                key={category.id}
                category={category}
                index={idx}
                onPress={() => handleCategoryPress(category)}
              />
            ))}
          </View>
        </View>

        {/* Featured Items with Category Filter - FROM API */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>
              {selectedCategory ? `${selectedCategory} Specials` : 'Our Menu'}
            </ThemedText>
            {selectedCategory && (
              <TouchableOpacity onPress={() => setSelectedCategory(null)}>
                <ThemedText style={styles.clearFilter}>Clear</ThemedText>
              </TouchableOpacity>
            )}
          </View>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#667EEA" />
              <ThemedText style={styles.loadingText}>Loading menu items...</ThemedText>
            </View>
          ) : filteredItems.length > 0 ? (
            <FlatList
              data={filteredItems}
              renderItem={({ item, index }) => (
                <TouchableOpacity onPress={() => handleItemPress(item)}>
                  <FeaturedItemCard item={item} index={index} />
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id || item._id || Math.random().toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
            />
          ) : (
            <View style={styles.emptyMenuContainer}>
              <IconSymbol name="fork.knife" size={48} color="#667EEA" />
              <ThemedText style={styles.emptyMenuText}>No items available</ThemedText>
            </View>
          )}
        </View>

        {/* Reviews Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>Guest Reviews</ThemedText>
            <TouchableOpacity>
              <ThemedText style={styles.seeAllLink}>See All →</ThemedText>
            </TouchableOpacity>
          </View>
          <FlatList
            data={reviews}
            renderItem={({ item }) => <ReviewCard review={item} onLike={() => {}} />}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.reviewsList}
          />
        </View>

        <AboutSection />
        <BottomCTA />
      </Animated.ScrollView>

      {/* Item Detail Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <BlurView intensity={90} tint="dark" style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedItem && (
              <>
                <LinearGradient
                  colors={['#667EEA', '#764BA2']}
                  style={styles.modalGradient}
                >
                  <ThemedText style={styles.modalEmoji}>{selectedItem.image || '🍽️'}</ThemedText>
                  <ThemedText style={styles.modalTitle}>{selectedItem.name}</ThemedText>
                  <View style={styles.modalRating}>
                    <IconSymbol name="star.fill" size={18} color="#FFD700" />
                    <ThemedText style={styles.modalRatingText}>{selectedItem.rating || 4.5}</ThemedText>
                  </View>
                  <ThemedText style={styles.modalPrice}>{formatPrice(selectedItem.price)}</ThemedText>
                  {selectedItem.description && (
                    <ThemedText style={styles.modalDescription}>{selectedItem.description}</ThemedText>
                  )}
                  <TouchableOpacity style={styles.modalOrderButton}>
                    <LinearGradient colors={['#FF416C', '#FF4B2B']} style={styles.modalOrderGradient}>
                      <ThemedText style={styles.modalOrderText}>Add to Order</ThemedText>
                      <IconSymbol name="arrow.right" size={16} color="#FFFFFF" />
                    </LinearGradient>
                  </TouchableOpacity>
                </LinearGradient>
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={() => setModalVisible(false)}
                >
                  <IconSymbol name="xmark.circle.fill" size={32} color="#FFFFFF" />
                </TouchableOpacity>
              </>
            )}
          </View>
        </BlurView>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A1A',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroContainer: {
    marginBottom: 20,
  },
  heroBackground: {
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
  },
  heroBlur: {
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroEmoji: {
    fontSize: 70,
    marginBottom: 16,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  restaurantName: {
    fontSize: 42,
    fontWeight: '800',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    color: '#FFFFFF',
    letterSpacing: 2,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  tagline: {
    fontSize: 16,
    color: '#FFFFFFCC',
    marginTop: 8,
    letterSpacing: 1,
  },
  heroStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 40,
    gap: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFFAA',
  },
  statDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#FFFFFF33',
  },
  searchContainer: {
    alignSelf: 'center',
    marginVertical: 16,
  },
  searchGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 30,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    padding: 0,
  },
  quickInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 24,
    gap: 12,
  },
  infoCard: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  infoCardActive: {
    shadowColor: '#667EEA',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  infoCardGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#667EEA',
  },
  infoLabelActive: {
    color: '#FFFFFF',
  },
  infoValue: {
    fontSize: 10,
    color: '#FFFFFFAA',
    textAlign: 'center',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  seeAllLink: {
    fontSize: 13,
    color: '#667EEA',
    fontWeight: '600',
  },
  clearFilter: {
    fontSize: 13,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  offersList: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  offerCardWrapper: {
    marginRight: 16,
  },
  offerCard: {
    width: width - 80,
    padding: 20,
    borderRadius: 24,
    justifyContent: 'space-between',
    minHeight: 140,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  offerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  offerSubtitle: {
    fontSize: 13,
    color: '#FFFFFFCC',
    marginTop: 6,
  },
  offerCodeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    marginTop: 16,
    alignSelf: 'flex-start',
    gap: 10,
  },
  offerCode: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryItem: {
    width: '30%',
    aspectRatio: 1,
  },
  categoryGradient: {
    flex: 1,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  categoryIcon: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  featuredList: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  featuredCardWrapper: {
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },
  featuredCard: {
    width: 160,
    borderRadius: 28,
    overflow: 'hidden',
    padding: 16,
    position: 'relative',
  },
  featuredCardContent: {
    alignItems: 'center',
  },
  featuredEmoji: {
    fontSize: 52,
    marginBottom: 12,
  },
  featuredName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  featuredPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  quickAddButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
  },
  reviewsList: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  reviewCard: {
    width: width - 80,
    padding: 18,
    borderRadius: 28,
    marginRight: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  reviewAvatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewAvatar: {
    fontSize: 24,
  },
  reviewMeta: {
    flex: 1,
  },
  reviewName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  reviewStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  reviewDate: {
    fontSize: 11,
    color: '#AAAAAA',
    marginLeft: 8,
  },
  reviewText: {
    fontSize: 14,
    color: '#DDDDDD',
    lineHeight: 20,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  reviewFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 12,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  likeText: {
    fontSize: 13,
    color: '#AAAAAA',
  },
  likedText: {
    color: '#FF6B6B',
  },
  shareReviewButton: {
    padding: 4,
  },
  aboutWrapper: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  aboutCard: {
    borderRadius: 28,
    padding: 20,
    overflow: 'hidden',
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#667EEA',
    marginBottom: 12,
  },
  aboutContentContainer: {
    overflow: 'hidden',
  },
  aboutText: {
    fontSize: 14,
    color: '#CCCCCC',
    lineHeight: 22,
  },
  aboutTextExpanded: {
    fontSize: 14,
    color: '#CCCCCC',
    lineHeight: 22,
    marginTop: 12,
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    paddingVertical: 8,
  },
  expandButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#667EEA',
  },
  ctaWrapper: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 40,
    gap: 12,
    shadowColor: '#FF416C',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width * 0.85,
    borderRadius: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  modalGradient: {
    padding: 24,
    alignItems: 'center',
    gap: 16,
  },
  modalEmoji: {
    fontSize: 64,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  modalRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  modalRatingText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalPrice: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  modalOrderButton: {
    marginTop: 8,
    width: '100%',
    borderRadius: 40,
    overflow: 'hidden',
  },
  modalOrderGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 10,
  },
  modalOrderText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalCloseButton: {
    position: 'absolute',
    top: -40,
    right: -10,
  },
  loadingContainer: {
    paddingHorizontal: 16,
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 16,
    color: '#CCCCCC',
  },
  emptyMenuContainer: {
    paddingHorizontal: 16,
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyMenuText: {
    fontSize: 16,
    color: '#AAAAAA',
    marginTop: 12,
  },
  modalDescription: {
    fontSize: 14,
    color: '#FFFFFFDD',
    textAlign: 'center',
    marginHorizontal: 4,
    lineHeight: 20,
  },
});