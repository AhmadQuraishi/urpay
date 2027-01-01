import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import QRCashOutAmount from 'src/features/cashout/screens/amount';
import QRCashOutOTP from 'src/features/cashout/screens/otp';
import QRCashOutScan from 'src/features/cashout/screens/scan';
import QRCashOutSuccess from 'src/features/cashout/screens/success';
import QRCashOutTutorial from 'src/features/cashout/screens/tutorial';
import {PrivateRoutes} from 'src/routes/RoutesList';

const Stack = createNativeStackNavigator();

export const CashoutRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={PrivateRoutes.CASHOUT.TUTORIAL}
      headerMode={'none'}>
      <Stack.Screen
        name={PrivateRoutes.CASHOUT.AMOUNT}
        component={QRCashOutAmount}
      />
      <Stack.Screen
        name={PrivateRoutes.CASHOUT.TUTORIAL}
        component={QRCashOutTutorial}
      />
      <Stack.Screen name={PrivateRoutes.CASHOUT.OTP} component={QRCashOutOTP} />
      <Stack.Screen
        name={PrivateRoutes.CASHOUT.SCAN}
        component={QRCashOutScan}
      />
      <Stack.Screen
        name={PrivateRoutes.CASHOUT.SUCCESS}
        component={QRCashOutSuccess}
        options={{gestureEnabled: false}}
      />
    </Stack.Navigator>
  );
};
