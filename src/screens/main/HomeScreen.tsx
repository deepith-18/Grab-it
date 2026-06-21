import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar
} from 'react-native';
import { ProductCard } from '../../components/ProductCard';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/AppNavigator';
import { useAuthStore } from '../../store/authStore';

type HomeNavProp = NativeStackNavigationProp<AppStackParamList, 'MainTabs'>;

const SUB_STORES = [
  { id: 's1', name: 'grab it', type: 'main', active: true },
  { id: 's2', name: 'Summer Store', type: 'seasonal', active: false },
  { id: 's3', name: 'Super Mall', type: 'mall', active: false },
  { id: 's4', name: 'Cafe Store', type: 'cafe', active: false },
];

const CATEGORIES = [
  { id: 'c1', name: 'All', icon: 'basket' },
  { id: 'c2', name: 'Match Day', icon: 'cricket' },
  { id: 'c3', name: 'Fresh', icon: 'food-apple' },
  { id: 'c4', name: 'Electronics', icon: 'headphones' },
  { id: 'c5', name: 'Fashion', icon: 'tag' },
];

const PRODUCTS = [
  { id: '1', name: 'Fresh Cow Milk', price: 30, weight: '500 ml', imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=200&auto=format&fit=crop' },
  { id: '2', name: 'Farm Fresh Eggs', price: 80, weight: '6 pcs', imageUrl: 'https://images.unsplash.com/photo-1587486913049-53fc88980cb6?q=80&w=200&auto=format&fit=crop' },
  { id: '3', name: 'Whole Wheat Bread', price: 45, weight: '400 g', imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=200&auto=format&fit=crop' },
  { id: '4', name: 'Robusta Bananas', price: 60, weight: '1 kg', imageUrl: 'https://images.unsplash.com/photo-1571501474524-18115682cbce?q=80&w=200&auto=format&fit=crop' },
  { id: '5', name: 'Amul Butter', price: 55, weight: '100 g', imageUrl: 'https://images.unsplash.com/photo-1589136777351-fdc9c9cb1b49?q=80&w=200&auto=format&fit=crop' },
  { id: '6', name: 'Coca Cola', price: 40, weight: '750 ml', imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=200&auto=format&fit=crop' },
];

export const HomeScreen = () => {
  const navigation = useNavigation<HomeNavProp>();
  const { userData } = useAuthStore();

  const renderHeader = () => (
    <View style={styles.topSection}>
      {/* Time & Address Bar */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <View style={styles.timeRow}>
            <MaterialCommunityIcons name="flash" size={24} color="#1A1A1A" />
            <Text style={styles.timeTitle}>8 minutes</Text>
          </View>
          <TouchableOpacity style={styles.addressRow} activeOpacity={0.7}>
            <Text style={styles.locationSubText} numberOfLines={1}>
              {userData?.name ? `${userData.name}'s Home` : 'Other'} - {userData?.dob || 'SS Luxury PG, 4, global villag...'}
            </Text>
            <Ionicons name="chevron-down" size={14} color="#1A1A1A" style={styles.chevron} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.profileBadge}
          onPress={() => navigation.navigate('Profile' as any)}
        >
          <Ionicons name="person-circle-outline" size={32} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      {/* Sub-Store Horizontal Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.subStoresScroll}
      >
        {SUB_STORES.map(store => (
          <TouchableOpacity
            key={store.id}
            style={[
              styles.storePill,
              store.active ? styles.storePillActive : styles.storePillInactive
            ]}
          >
            <Text style={[
              styles.storePillText,
              store.active ? styles.storeActiveText : styles.storeInactiveText
            ]}>
              {store.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modern Search Input Container */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder='Search "Face Wash" or "Milk"'
          placeholderTextColor="#7A7A7A"
        />
      </View>

      {/* Categories Horizontal Strip Grid */}
      <View style={styles.categoriesSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity key={cat.id} style={styles.categoryItem} activeOpacity={0.8}>
              <View style={styles.categoryIconCircle}>
                <MaterialCommunityIcons name={cat.icon as any} size={24} color="#FF3269" />
              </View>
              <Text style={styles.categoryName} numberOfLines={1}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Promotional Value Props */}
      <View style={styles.promoRow}>
        <View style={styles.promoCard}>
          <Text style={styles.promoTitle}>₹0 FEES</Text>
          <Text style={styles.promoSubtitle}>On your first 3 orders</Text>
        </View>
        <View style={styles.promoCardAccent}>
          <Text style={styles.promoTitleAccent}>FRESH @ ₹5</Text>
          <Text style={styles.promoSubtitle}>Handpicked daily essentials</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4EEF6" />
      <View style={styles.container}>
        <FlatList
          data={PRODUCTS}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.columnWrapper}
          ListHeaderComponent={renderHeader}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ProductCard
              id={item.id}
              name={item.name}
              price={item.price}
              weight={item.weight}
              imageUrl={item.imageUrl}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4EEF6', // Light pastel purple tinted header background
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // High contrast clean white content zone
  },
  topSection: {
    backgroundColor: '#F4EEF6',
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  headerLeft: {
    flex: 1,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1A1A1A',
    marginLeft: 2,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationSubText: {
    fontSize: 13,
    color: '#4A4A4A',
    fontWeight: '600',
    maxWidth: '85%',
  },
  chevron: {
    marginLeft: 4,
  },
  profileBadge: {
    padding: 4,
  },
  subStoresScroll: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  storePill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 1,
  },
  storePillActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2D4E7',
  },
  storePillInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderColor: 'transparent',
  },
  storePillText: {
    fontSize: 13,
    fontWeight: '800',
  },
  storeActiveText: {
    color: '#FF3269', // Brand theme color
  },
  storeInactiveText: {
    color: '#6A6A6A',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  categoriesSection: {
    marginTop: 16,
  },
  categoriesScroll: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
    width: 68,
  },
  categoryIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  categoryName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#333333',
    marginTop: 6,
    textAlign: 'center',
  },
  promoRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    marginTop: 16,
  },
  promoCard: {
    flex: 0.48,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  promoCardAccent: {
    flex: 0.48,
    backgroundColor: '#EBF8EE',
    borderRadius: 16,
    padding: 12,
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FF3269',
  },
  promoTitleAccent: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1A873B',
  },
  promoSubtitle: {
    fontSize: 11,
    color: '#666666',
    fontWeight: '500',
    marginTop: 2,
  },
  gridContent: {
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
    paddingBottom: 32,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    marginBottom: 12,
  },
});