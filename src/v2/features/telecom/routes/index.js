import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TelecomLocalOTP from '../features/localRecharge/screens/otp';
import TelecomLocalServices from '../features/localRecharge/screens/services';
import LocalRechargeSuccess from '../features/localRecharge/screens/success';


import {PrivateRoutes as PRV_Routes} from '../../../routes/RoutesList';

import TelecomLandingScreen from '../screens/landing';
import LocalRechargeLandingScreen from '../features/localRecharge/screens/landing';
import TelecomLocalPackages from '../features/localRecharge/screens/recharge';
import TelecomLocalQuickNetPackages from '../features/localRecharge/screens/quickNetPackages';
import TelecomLocalSAWAPackages from '../features/localRecharge/screens/sawaPackages';
import TelecomLocalMobile from '../features/localRecharge/screens/enterMobileNumber';
import TelecomLocalConfirmation from '../features/localRecharge/screens/confirmation';
import { LocalRechargeContextProvider } from '../features/localRecharge/context';
import TelecomOrderHistory from 'src/v2/features/telecom/screens/orderHistory';
import TelecomOrderDetails from 'src/v2/features/telecom/screens/orderDetails';
import ShareImageScreen from 'src/v2/features/telecom/screens/shareImage';

// International Recharge V2 Screens
import { InternationalRechargeContextProvider } from '../features/internationalRecharge/context';
import IntlV2EnterPhoneNumber from '../features/internationalRecharge/screens/enterPhoneNumber';
import IntlV2Products from '../features/internationalRecharge/screens/products';
import IntlV2ProviderSelection from '../features/internationalRecharge/screens/providerSelection';
import IntlV2Confirmation from '../features/internationalRecharge/screens/confirmation';
import IntlV2OTP from '../features/internationalRecharge/screens/otp';

const Stack = createNativeStackNavigator();

export const TelecomRechargeRoutes = () => {
  return (
    <LocalRechargeContextProvider>
      <InternationalRechargeContextProvider>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
          initialRouteName={PRV_Routes.TELECOM.ORIGIN}
          headerMode={'none'}
        >
          <Stack.Screen
            name={PRV_Routes.TELECOM.ORIGIN}
            component={TelecomLandingScreen}
          />

          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.PROVIDERS}
            component={LocalRechargeLandingScreen}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.PACKAGES}
            component={TelecomLocalPackages}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.QUICK_NET_PACKAGES}
            component={TelecomLocalQuickNetPackages}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.SAWA_PACKAGES}
            component={TelecomLocalSAWAPackages}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.SERVICES}
            component={TelecomLocalServices}
          />

          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.NUMBER}
            component={TelecomLocalMobile}
          />

          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.CONFIRMATION}
            component={TelecomLocalConfirmation}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.OTP}
            component={TelecomLocalOTP}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.LOCAL.SUCCESS}
            component={LocalRechargeSuccess}
            options={{ gestureEnabled: false }}
          />

          <Stack.Screen
            name={PRV_Routes.TELECOM.TRANSACTION_DETAILS}
            component={TelecomOrderDetails}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.SHARE_IMAGE}
            component={ShareImageScreen}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.TRANSACTIONS}
            component={TelecomOrderHistory}
          />

          {/* International Recharge V2 Screens */}
          <Stack.Screen
            name={PRV_Routes.TELECOM.INTL_V2.PHONE_NUMBER}
            component={IntlV2EnterPhoneNumber}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.INTL_V2.PRODUCTS}
            component={IntlV2Products}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.INTL_V2.PROVIDERS}
            component={IntlV2ProviderSelection}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.INTL_V2.CONFIRMATION}
            component={IntlV2Confirmation}
          />
          <Stack.Screen
            name={PRV_Routes.TELECOM.INTL_V2.OTP}
            component={IntlV2OTP}
          />
        </Stack.Navigator>
      </InternationalRechargeContextProvider>
    </LocalRechargeContextProvider>
  );
};
