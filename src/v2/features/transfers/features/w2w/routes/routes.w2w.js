import {useRoute} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import * as React from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import AmountScreen from '../screens/amount';
import PurposeScreen from '../screens/purpose';
import ConfirmScreen from '../screens/confirm';
import OTPScreen from '../screens/otp';
import IVRScreen from '../screens/ivr';
import SuccessScreen from '../screens/success';
import QRCodeScreen from '../screens/qrcode';
import OneTimeTransfer from '../screens/oneTimeTransfer';

const Stack = createNativeStackNavigator();

export const W2WTransferRoutes = () => {
  const route = useRoute();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}>
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.AMOUNT}
        component={AmountScreen}
        initialParams={route?.params}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.ONE_TIME_TRANSFER}
        component={OneTimeTransfer}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.PURPOSE}
        component={PurposeScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.CONFIRM}
        component={ConfirmScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.OTP}
        component={OTPScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.IVR}
        component={IVRScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.SUCCESS}
        component={SuccessScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.W2W_TRANSFER.QR_CODE}
        component={QRCodeScreen}
      />
    </Stack.Navigator>
  );
};
