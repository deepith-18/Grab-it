import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderConfirm'>;

const OrderConfirmScreen: React.FC<Props> = ({ route }) => {
  const { orderId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Confirmed</Text>
      <Text style={styles.orderId}>Order ID: {orderId}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  orderId: {
    marginTop: 8,
    fontSize: 14,
    color: '#555',
  },
});

export default OrderConfirmScreen;
