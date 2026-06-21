import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Animated, 
  Dimensions, 
  StatusBar 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AppNavigator';

type SplashNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Splash'>;

const { height } = Dimensions.get('window');

export const SplashScreen = () => {
  const navigation = useNavigation<SplashNavigationProp>();
  
  // Animation Nodes
  const logoFade = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.9)).current;
  const backgroundTranslate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Run sequencing animations
    Animated.sequence([
      // 1. Softly fade in and pop the brand elements forward
      Animated.parallel([
        Animated.timing(logoFade, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        })
      ]),
      // Hold splash visibility for engagement
      Animated.delay(1200),
      // 2. Elegantly slide the branding upward to transition layouts smoothly
      Animated.timing(backgroundTranslate, {
        toValue: -height,
        duration: 600,
        useNativeDriver: true,
      })
    ]).start(() => {
      // Handoff to the clean card-based Login view
      navigation.replace('Login');
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF3269" />
      
      {/* Immersive high-energy brand backdrop masking element */}
      <Animated.View 
        style={[
          styles.brandBackground, 
          { transform: [{ translateY: backgroundTranslate }] }
        ]}
      >
        <Animated.View style={{ opacity: logoFade, transform: [{ scale: logoScale }], alignItems: 'center' }}>
          <Text style={styles.logoText}>
            Grab<Text style={styles.logoAccent}>it.</Text>
          </Text>
          <Text style={styles.tagline}>Everything you need, delivered instantly</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Pre-matches login screen baseline to eliminate blinking glitches
  },
  brandBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    backgroundColor: '#1A1A1A', // Sleek ultra-premium deep-slate quick commerce theme
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  logoText: {
    fontSize: 54,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1.5,
  },
  logoAccent: {
    color: '#FF3269', // Vibrant electric neon accent color
  },
  tagline: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '600',
    marginTop: 8,
    letterSpacing: 0.2,
  },
});
