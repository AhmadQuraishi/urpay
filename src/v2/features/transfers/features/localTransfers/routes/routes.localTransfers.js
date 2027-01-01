import {createNativeStackNavigator} from '@react-navigation/native-stack';
import * as React from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import AmountScreen from '../screens/amount';
import PurposeScreen from '../screens/purpose';
import ConfirmScreen from '../screens/confirm';
import LocalTransferOTPScreen from '../screens/otp';
import LocalTransferSuccessScreen from '../screens/success';
import {useRoute} from '@react-navigation/native';

const Stack = createNativeStackNavigator();

export const LocalTransferRoutes = () => {
  const route = useRoute();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}>
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.LOCAL_TRANSFER.AMOUNT}
        component={AmountScreen}
        initialParams={route?.params}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.LOCAL_TRANSFER.PURPOSE}
        component={PurposeScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.LOCAL_TRANSFER.CONFIRM}
        component={ConfirmScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.LOCAL_TRANSFER.OTP}
        component={LocalTransferOTPScreen}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.LOCAL_TRANSFER.SUCCESS}
        component={LocalTransferSuccessScreen}
      />
    </Stack.Navigator>
  );
};
