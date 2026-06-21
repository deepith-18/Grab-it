import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ActivityIndicator,
  StatusBar,
  Platform
} from 'react-native';
import { useCartStore } from '../../store/cartStore';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/AppNavigator';

type CartNavigationProp = NativeStackNavigationProp<AppStackParamList, 'MainTabs'>;

export const CartScreen = () => {
  const { items, getTotalAmount, addItem, removeItem } = useCartStore();
  const [isOrdering, setIsOrdering] = useState(false);
  const navigation = useNavigation<CartNavigationProp>();

  const total = getTotalAmount();
  const isCartEmpty = items.length === 0;

  const handlePlaceOrder = () => {
    // Navigate to the new Checkout screen to collect location and payment
    navigation.navigate('Checkout' as any);
  };

  if (isCartEmpty) {
    return (
      <SafeAreaView style={styles.emptySafeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconCircle}>
            <Ionicons name="basket-outline" size={64} color="#FF3269" />
          </View>
          <Text style={styles.emptyTitle}>Your basket is empty</Text>
          <Text style={styles.emptySub}>Add daily essentials and treats instantly to start an ultra-fast order.</Text>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => navigation.navigate('Home' as any)}
            activeOpacity={0.8}
          >
            <Text style={styles.browseButtonText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* High Visibility Top Bar */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Review Basket</Text>
        <Text style={styles.headerCount}>{items.length} {items.length === 1 ? 'Item' : 'Items'}</Text>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Instant SLA Counter Banner */}
        <View style={styles.deliveryBadge}>
          <MaterialCommunityIcons name="lightning-bolt" size={22} color="#1A873B" />
          <Text style={styles.deliveryText}>Delivering to your location in <Text style={styles.boldText}>8 mins</Text></Text>
        </View>

        {/* Itemized Grid Block */}
        <View style={styles.itemsListCard}>
          {items.map((item, index) => (
            <View key={item.id} style={[styles.cartItem, index === items.length - 1 ? styles.lastCartItem : null]}>
              <View style={styles.itemImageContainer}>
                <Image source={{ uri: item.imageUrl }} style={styles.itemImage} resizeMode="contain" />
              </View>
              <View style={styles.itemDetails}>
                <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.itemWeight}>{item.weight}</Text>
                <Text style={styles.itemPrice}>₹{item.price}</Text>
              </View>

              {/* Refined Quick-Commerce Stepper Control */}
              <View style={styles.stepperContainer}>
                <TouchableOpacity style={styles.stepperButton} onPress={() => removeItem(item.id)}>
                  <Ionicons name="remove" size={16} color="#FF3269" />
                </TouchableOpacity>
                <Text style={styles.stepperQty}>{item.qty}</Text>
                <TouchableOpacity style={styles.stepperButton} onPress={() => addItem(item)}>
                  <Ionicons name="add" size={16} color="#FF3269" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Detailed Item Bill Card Breakdown */}
        <View style={styles.billCardContainer}>
          <Text style={styles.billTitle}>Bill Details</Text>

          <View style={styles.billRow}>
            <View style={styles.labelRow}>
              <Ionicons name="document-text-outline" size={16} color="#7A7A7A" style={styles.rowIcon} />
              <Text style={styles.billLabel}>Item Total</Text>
            </View>
            <Text style={styles.billValue}>₹{total}</Text>
          </View>

          <View style={styles.billRow}>
            <View style={styles.labelRow}>
              <Ionicons name="bicycle-outline" size={16} color="#7A7A7A" style={styles.rowIcon} />
              <Text style={styles.billLabel}>Delivery Fee</Text>
            </View>
            <Text style={[styles.billValue, styles.freeText]}>FREE</Text>
          </View>

          <View style={styles.billRow}>
            <View style={styles.labelRow}>
              <Ionicons name="gift-outline" size={16} color="#7A7A7A" style={styles.rowIcon} />
              <Text style={styles.billLabel}>Handling Charge</Text>
            </View>
            <Text style={[styles.billValue, styles.freeText]}>FREE</Text>
          </View>

          <View style={styles.grandTotalRow}>
            <Text style={styles.grandTotalLabel}>Grand Total</Text>
            <Text style={styles.grandTotalValue}>₹{total}</Text>
          </View>
        </View>

        {/* Safe Scroll Spacing Padding */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Conversion Optimized Modern Bottom Interactive Panel */}
      <View style={styles.bottomBarContainer}>
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handlePlaceOrder}
          disabled={isOrdering}
          activeOpacity={0.9}
        >
          {isOrdering ? (
            <ActivityIndicator color="#ffffff" size="small" />
          ) : (
            <View style={styles.ctaContentRow}>
              <View style={styles.ctaPriceColumn}>
                <Text style={styles.ctaPriceText}>₹{total}</Text>
                <Text style={styles.ctaSubText}>GRAND TOTAL</Text>
              </View>
              <View style={styles.ctaActionRow}>
                <Text style={styles.ctaActionText}>Place Order</Text>
                <Ionicons name="chevron-forward" size={18} color="#ffffff" style={styles.ctaArrow} />
              </View>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  emptySafeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#EAEAEA',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  headerCount: {
    fontSize: 14,
    color: '#7A7A7A',
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFF0F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    color: '#7A7A7A',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  browseButton: {
    backgroundColor: '#FF3269',
    paddingHorizontal: 36,
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: '#FF3269',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  browseButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  deliveryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF8EE',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#D4F1DC',
  },
  deliveryText: {
    color: '#1A873B',
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
  },
  boldText: {
    fontWeight: '800',
  },
  itemsListCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
  },
  lastCartItem: {
    borderBottomWidth: 0,
    marginBottom: 0,
  },
  itemImageContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  itemImage: {
    width: '85%',
    height: '85%',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 2,
    lineHeight: 18,
  },
  itemWeight: {
    fontSize: 12,
    color: '#7A7A7A',
    fontWeight: '500',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    height: 36,
    borderWidth: 1.5,
    borderColor: '#FF3269',
    marginLeft: 12,
  },
  stepperButton: {
    width: 32,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperQty: {
    color: '#FF3269',
    fontWeight: '800',
    fontSize: 14,
    minWidth: 18,
    textAlign: 'center',
  },
  billCardContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  billTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowIcon: {
    marginRight: 8,
  },
  billLabel: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  billValue: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '700',
  },
  freeText: {
    color: '#1A873B',
    fontWeight: '700',
  },
  grandTotalRow: {
    borderTopWidth: 1.5,
    borderColor: '#F5F5F5',
    paddingTop: 14,
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  grandTotalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  grandTotalValue: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1A1A1A',
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
    borderTopWidth: 1,
    borderColor: '#EAEAEA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 10,
  },
  ctaButton: {
    backgroundColor: '#FF3269',
    borderRadius: 16,
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  ctaContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ctaPriceColumn: {
    justifyContent: 'center',
  },
  ctaPriceText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  ctaSubText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  ctaActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ctaActionText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
    marginRight: 4,
  },
  ctaArrow: {
    marginTop: 1,
  },
});