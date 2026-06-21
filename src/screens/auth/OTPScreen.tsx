import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StatusBar,
  SafeAreaView
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AuthStackParamList } from '../../navigation/AppNavigator';
import { useAuthStore } from '../../store/authStore';

type OTPRouteProp = RouteProp<AuthStackParamList, 'OTP'>;

export const OTPScreen = () => {
  const route = useRoute<OTPRouteProp>();
  const { phoneNumber, verificationId, name, email, dob, isSignup } = route.params;
  const setTokenAndData = useAuthStore((state) => state.setTokenAndData);

  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (text: string, index: number) => {
    // Grab only the last character to handle fast typing or autocomplete
    const cleanText = text.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = cleanText;
    setOtp(newOtp);

    if (cleanText.length === 1 && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      const newOtp = [...otp];

      if (otp[index] !== '') {
        // If current cell has a value, clear it but stay on this cell
        newOtp[index] = '';
        setOtp(newOtp);
      } else if (index > 0) {
        // If current cell is already empty, move backward and clear previous cell
        inputRefs.current[index - 1]?.focus();
        newOtp[index - 1] = '';
        setOtp(newOtp);
      }
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < 4) {
      Alert.alert('Incomplete OTP', 'Please enter the complete 4-digit verification code.');
      return;
    }

    const mockToken = 'mock_firebase_jwt_token_' + Date.now();
    await setTokenAndData(mockToken, {
      name: name,
      email: email,
      dob: dob,
      phone: phoneNumber
    });
  };

  const handleResend = () => {
    setTimer(30);
    setOtp(['', '', '', '']);
    inputRefs.current[0]?.focus();
    Alert.alert('OTP Resent', `A fresh 4-digit code has been forwarded to ${phoneNumber}`);
  };

  const isOtpComplete = otp.join('').length === 4;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.content}>

          {/* Header Segment */}
          <View style={styles.headerSection}>
            <Text style={styles.title}>Verify Details</Text>
            <Text style={styles.subtitle}>
              We've sent a 4-digit verification code to{' '}
              <Text style={styles.phoneHighlight}>{phoneNumber}</Text>
            </Text>
          </View>

          {/* OTP Custom Input Matrix */}
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => {
              const isFocused = focusedIndex === index;
              return (
                <TextInput
                  key={index}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  style={[
                    styles.otpInput,
                    digit ? styles.otpInputFilled : null,
                    isFocused ? styles.otpInputFocused : null
                  ]}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onFocus={() => setFocusedIndex(index)}
                  onChangeText={(text) => handleChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  autoFocus={index === 0}
                  selectTextOnFocus
                />
              );
            })}
          </View>

          {/* Core Submit Button */}
          <TouchableOpacity
            style={[styles.button, isOtpComplete ? styles.buttonActive : styles.buttonInactive]}
            onPress={handleVerify}
            disabled={!isOtpComplete}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Verify and Proceed</Text>
          </TouchableOpacity>

          {/* Dynamic Resend Verification Actions */}
          <View style={styles.resendContainer}>
            {timer > 0 ? (
              <Text style={styles.resendText}>
                Resend code available in <Text style={styles.timerText}>{timer}s</Text>
              </Text>
            ) : (
              <View style={styles.resendActionRow}>
                <Text style={styles.resendText}>Didn't receive the text? </Text>
                <TouchableOpacity onPress={handleResend}>
                  <Text style={styles.resendButton}>Resend OTP</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  headerSection: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#666666',
    lineHeight: 22,
  },
  phoneHighlight: {
    fontWeight: '700',
    color: '#1A1A1A',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  otpInput: {
    width: 68,
    height: 68,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#EAEAEA',
    backgroundColor: '#FAFAFA',
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1A1A1A',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.02,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  otpInputFilled: {
    borderColor: '#EAEAEA',
    backgroundColor: '#FAFAFA',
  },
  otpInputFocused: {
    borderColor: '#FF3269',
    backgroundColor: '#ffffff',
    borderWidth: 2,
  },
  button: {
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  buttonActive: {
    backgroundColor: '#FF3269',
    shadowColor: '#FF3269',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonInactive: {
    backgroundColor: '#EAEAEA',
    elevation: 0,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  resendContainer: {
    alignItems: 'center',
    height: 24,
  },
  resendActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#7A7A7A',
    fontWeight: '500',
  },
  timerText: {
    fontWeight: '700',
    color: '#1A1A1A',
  },
  resendButton: {
    fontSize: 14,
    color: '#FF3269',
    fontWeight: '700',
  },
});