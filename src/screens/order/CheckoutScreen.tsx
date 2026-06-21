import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/AppNavigator';
import { useCartStore } from '../../store/cartStore';

type CheckoutNavigationProp = NativeStackNavigationProp<AppStackParamList, 'Checkout'>;

export const CheckoutScreen = () => {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const navigation = useNavigation<CheckoutNavigationProp>();
  const { getTotalAmount, clearCart } = useCartStore();

  const total = getTotalAmount();
  const isFormValid = address.trim().length > 5 && city.trim().length > 2 && pincode.trim().length === 6;

  const handlePayment = () => {
    /* 
    // === ACTUAL RAZORPAY INTEGRATION ===
    // Note: To use this, you MUST install: npm install react-native-razorpay
    // AND you can no longer use standard Expo Go. You must run: npx expo run:android
    
    import RazorpayCheckout from 'react-native-razorpay';
    
    var options = {
      description: 'Order from ZeptoClone',
      image: 'https://i.imgur.com/3g7nmJC.png',
      currency: 'INR',
      key: 'YOUR_RAZORPAY_TEST_KEY_ID', // <--- PUT YOUR API KEY HERE
      amount: total * 100, // Amount is in currency subunits (paise). Default currency is INR. Hence, 50000 refers to 50000 paise
      name: 'ZeptoClone',
      theme: { color: '#FF3269' }
    };
    
    RazorpayCheckout.open(options).then((data) => {
      // handle success
      // alert(`Success: ${data.razorpay_payment_id}`);
      clearCart();
      navigation.replace('OrderConfirm');
    }).catch((error) => {
      // handle failure
      alert(`Error: ${error.code} | ${error.description}`);
    });
    */

    // === CURRENT MOCK INTEGRATION (For Expo Go) ===
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      navigation.replace('OrderConfirm');
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Delivery Location Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Delivery Details</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.floatingLabel}>Complete Address</Text>
            <TextInput
              style={styles.creativeInput}
              placeholder="House/Flat No, Building Name, Street"
              placeholderTextColor="#A0AAB8"
              value={address}
              onChangeText={setAddress}
            />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={[styles.inputContainer, { flex: 0.55, marginRight: 12 }]}>
              <Text style={styles.floatingLabel}>City</Text>
              <TextInput
                style={styles.creativeInput}
                placeholder="City Name"
                placeholderTextColor="#A0AAB8"
                value={city}
                onChangeText={setCity}
              />
            </View>

            <View style={[styles.inputContainer, { flex: 0.45 }]}>
              <Text style={styles.floatingLabel}>Pincode</Text>
              <TextInput
                style={styles.creativeInput}
                placeholder="6 Digits"
                placeholderTextColor="#A0AAB8"
                keyboardType="numeric"
                maxLength={6}
                value={pincode}
                onChangeText={setPincode}
              />
            </View>
          </View>
        </View>

        {/* Payment Summary Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Payable Amount</Text>
            <Text style={styles.summaryValue}>₹{total}</Text>
          </View>
        </View>
        
        {/* Razorpay Mock Badge */}
        <View style={styles.razorpayBadge}>
          <Ionicons name="shield-checkmark" size={16} color="#4b7dfa" />
          <Text style={styles.razorpayText}>Secured by Razorpay</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Payment Button */}
      <View style={styles.bottomBarContainer}>
        <TouchableOpacity
          style={[styles.payButton, isFormValid ? styles.payButtonActive : styles.payButtonInactive]}
          onPress={handlePayment}
          disabled={!isFormValid || isProcessing}
          activeOpacity={0.9}
        >
          {isProcessing ? (
            <ActivityIndicator color="#ffffff" size="small" />
          ) : (
            <View style={styles.payContentRow}>
              <Text style={styles.payButtonText}>Pay ₹{total}</Text>
              <Ionicons name="lock-closed" size={18} color="#ffffff" />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#EAEAEA',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  inputContainer: {
    backgroundColor: '#F7F9FC',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: '#EDF1F7',
  },
  floatingLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#8F9BB3',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  creativeInput: {
    fontSize: 16,
    color: '#222B45',
    fontWeight: '600',
    padding: 0,
    margin: 0,
    height: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#666',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 18,
    color: '#1A1A1A',
    fontWeight: '900',
  },
  razorpayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  razorpayText: {
    marginLeft: 6,
    fontSize: 13,
    color: '#666',
    fontWeight: '600',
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
  payButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  payButtonActive: {
    backgroundColor: '#3399cc', // Razorpay blue
    shadowColor: '#3399cc',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  payButtonInactive: {
    backgroundColor: '#EAEAEA',
  },
  payContentRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
    marginRight: 8,
  },
});
