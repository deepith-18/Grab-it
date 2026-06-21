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
  SafeAreaView,
  StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AppNavigator';
import DateTimePicker from '@react-native-community/datetimepicker';

type SignupNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Signup'>;

export const SignupScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dob, setDob] = useState('');

  const navigation = useNavigation<SignupNavigationProp>();

  const isFormValid = phoneNumber.length >= 10 && name.trim().length > 2 && email.includes('@') && dob.length > 0;

  const handleDateChange = (event: any, selectedDate?: Date) => {
    // Hide picker for Android immediately; keep open for iOS modal management
    if (Platform.OS === 'android') setShowDatePicker(false);

    if (selectedDate) {
      setDate(selectedDate);
      const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
      setDob(selectedDate.toLocaleDateString('en-GB', options));
    }
  };

  const handleGetOTP = () => {
    if (!isFormValid) {
      Alert.alert('Missing Info', 'Please fill out all the fields to secure your account.');
      return;
    }

    const mockVerificationId = 'mock_ver_id_' + Math.random().toString(36).substring(7);
    navigation.navigate('OTP', {
      verificationId: mockVerificationId,
      phoneNumber: `+91${phoneNumber}`,
      name: name,
      email: email,
      dob: dob,
      isSignup: true
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* Background Layers to fix the logo visibility issue */}
        <View style={styles.pageBackground} />
        <View style={styles.headerBanner} />

        {/* Absolute Header Navigation */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>✕ Close</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand/Hero Header */}
          <View style={styles.brandContainer}>
            <Text style={styles.brandText}>Grab<Text style={styles.brandAccent}>it.</Text></Text>
            <Text style={styles.tagline}>Everything you need, delivered instantly</Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to begin ordering ultra-fast items</Text>

            {/* Creative Form Inputs */}
            <View style={styles.inputContainer}>
              <Text style={styles.floatingLabel}>Full Name</Text>
              <TextInput
                style={styles.creativeInput}
                placeholder="e.g. Deepith N"
                placeholderTextColor="#A0AAB8"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.floatingLabel}>Email Address</Text>
              <TextInput
                style={styles.creativeInput}
                placeholder="e.g. deepith@gmail.com"
                placeholderTextColor="#A0AAB8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <TouchableOpacity
              style={styles.inputContainer}
              onPress={() => setShowDatePicker(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.floatingLabel}>Date of Birth</Text>
              <Text style={dob ? styles.creativeDateText : styles.creativeDatePlaceholder}>
                {dob || "Select your birth date"}
              </Text>
            </TouchableOpacity>

            {/* Platform Specific Picker Logic Wrapper */}
            {showDatePicker && (
              Platform.OS === 'ios' ? (
                <View style={styles.iosModalContainer}>
                  <View style={styles.iosModalContent}>
                    <TouchableOpacity
                      style={styles.iosDoneButton}
                      onPress={() => setShowDatePicker(false)}
                    >
                      <Text style={styles.iosDoneText}>Done</Text>
                    </TouchableOpacity>
                    <DateTimePicker
                      value={date}
                      mode="date"
                      display="spinner"
                      onChange={handleDateChange}
                      maximumDate={new Date()}
                    />
                  </View>
                </View>
              ) : (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="default"
                  onChange={handleDateChange}
                  maximumDate={new Date()}
                />
              )
            )}

            <View style={styles.inputContainer}>
              <Text style={styles.floatingLabel}>Phone Number</Text>
              <View style={styles.creativePhoneWrapper}>
                <Text style={styles.creativePrefix}>+91</Text>
                <TextInput
                  style={styles.creativePhoneInput}
                  placeholder="00000 00000"
                  placeholderTextColor="#A0AAB8"
                  keyboardType="phone-pad"
                  maxLength={10}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                />
              </View>
            </View>

            {/* Dynamic Action Button */}
            <TouchableOpacity
              style={[styles.button, isFormValid ? styles.buttonActive : styles.buttonInactive]}
              onPress={handleGetOTP}
              disabled={!isFormValid}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Get Verification OTP</Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  pageBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F8F9FA',
  },
  headerBanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 320,
    backgroundColor: '#1A1A1A',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    zIndex: 10,
    backgroundColor: 'transparent',
  },
  backButton: {
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  backText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 8,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: 24,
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
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 32,
  },
  inputContainer: {
    backgroundColor: '#F7F9FC',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 18,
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
    fontSize: 17,
    color: '#222B45',
    fontWeight: '600',
    padding: 0,
    margin: 0,
    height: 28,
  },
  creativeDateText: {
    fontSize: 17,
    color: '#222B45',
    fontWeight: '600',
    height: 28,
    textAlignVertical: 'center',
    paddingTop: Platform.OS === 'ios' ? 4 : 0,
  },
  creativeDatePlaceholder: {
    fontSize: 17,
    color: '#A0AAB8',
    height: 28,
    textAlignVertical: 'center',
    paddingTop: Platform.OS === 'ios' ? 4 : 0,
  },
  creativePhoneWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  creativePrefix: {
    fontSize: 17,
    color: '#222B45',
    fontWeight: '700',
    marginRight: 10,
  },
  creativePhoneInput: {
    flex: 1,
    fontSize: 17,
    color: '#222B45',
    fontWeight: '600',
    padding: 0,
    margin: 0,
    height: 28,
  },
  button: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  buttonActive: {
    backgroundColor: '#FF3269',
    shadowColor: '#FF3269',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonInactive: {
    backgroundColor: '#EAEAEA',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  loginText: {
    color: '#666',
    fontSize: 15,
  },
  loginLink: {
    color: '#FF3269',
    fontSize: 15,
    fontWeight: '700',
  },
  /* iOS DatePicker Modal layout styles */
  iosModalContainer: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-end',
    zIndex: 999,
  },
  iosModalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
  },
  iosDoneButton: {
    alignSelf: 'flex-end',
    padding: 16,
  },
  iosDoneText: {
    color: '#FF3269',
    fontWeight: '700',
    fontSize: 16,
  },
});