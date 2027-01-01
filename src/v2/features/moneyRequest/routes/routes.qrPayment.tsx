import * as React from 'react';
import {useRoute} from '@react-navigation/core';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import QRPaymentConfirmationScreen from '../screens/qrPayment/QRPaymentConfirmation';
import QRPaymentOTPScreen from '../screens/qrPayment/otp';
import {QR_PAYMENT_ROUTES} from '../screens/qrPayment/constants';

const Stack = createNativeStackNavigator();

export const QRPaymentRoutes = () => {
  const route = useRoute();
  return (
    <Stack.Navigator
      initialRouteName={QR_PAYMENT_ROUTES.CONFIRMATION}
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}>
      <Stack.Screen
        name={QR_PAYMENT_ROUTES.CONFIRMATION}
        component={QRPaymentConfirmationScreen}
        initialParams={route?.params}
      />
      <Stack.Screen
        name={QR_PAYMENT_ROUTES.OTP}
        component={QRPaymentOTPScreen}
      />
    </Stack.Navigator>
  );
};
