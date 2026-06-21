import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AppNavigator';

type LoginNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export const LoginScreen = () => {
  const [contact, setContact] = useState('');
  const navigation = useNavigation<LoginNavigationProp>();

  const isEmail = contact.includes('@');
  const isPhone = !isNaN(Number(contact)) && contact.length >= 10;
  const isFormValid = isEmail || isPhone;

  const handleGetOTP = () => {
    if (!isFormValid) {
      Alert.alert('Invalid Entry', 'Please enter a valid email address or 10-digit phone number.');
      return;
    }

    const mockVerificationId = 'mock_ver_id_' + Math.random().toString(36).substring(7);
    navigation.navigate('OTP', {
      verificationId: mockVerificationId,
      phoneNumber: isPhone ? `+91${contact}` : contact,
      name: 'Existing User',
      email: isEmail ? contact : 'existing@user.com',
      dob: '01 Jan 1990',
      isSignup: false
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      
      {/* Immersive Brand Header Banner */}
      <View style={styles.headerBanner} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Brand/Hero Header */}
        <View style={styles.brandContainer}>
          <Text style={styles.brandText}>Grab<Text style={styles.brandAccent}>it.</Text></Text>
          <Text style={styles.tagline}>Everything you need, delivered instantly</Text>
        </View>

        {/* Input Card Form */}
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Enter your details to log in to your account</Text>

          <Text style={styles.label}>Email or Phone Number</Text>
          <TextInput
            style={styles.inputBox}
            placeholder="e.g. name@gmail.com or 9876543210"
            placeholderTextColor="#aaa"
            value={contact}
            onChangeText={setContact}
            autoCapitalize="none"
            keyboardType={contact.includes('@') ? 'email-address' : 'default'}
          />

          <TouchableOpacity
            style={[styles.button, isFormValid ? styles.buttonActive : styles.buttonInactive]}
            onPress={handleGetOTP}
            disabled={!isFormValid}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Switch Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>New to Grab it? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signupLink}>Create an account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerBanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
    backgroundColor: '#1A1A1A',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  brandText: {
    fontSize: 46,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  brandAccent: {
    color: '#FF3269',
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 28,
    lineHeight: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputBox: {
    borderWidth: 1.5,
    borderColor: '#EAEAEA',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 24,
    backgroundColor: '#FAFAFA',
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  button: {
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF3269',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  buttonActive: {
    backgroundColor: '#FF3269',
    elevation: 4,
  },
  buttonInactive: {
    backgroundColor: '#EAEAEA',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  signupText: {
    color: '#666',
    fontSize: 15,
  },
  signupLink: {
    color: '#FF3269',
    fontSize: 15,
    fontWeight: '700',
  },
});