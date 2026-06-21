import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const OrderConfirmScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Confirmation</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
