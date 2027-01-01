import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {GiftProvider} from '../context';

// Screen imports
import IntroScreen from '../screens/intro';
import DashboardScreen from '../screens/dashboard';
import GiftDetailsScreen from '../screens/giftDetails';
import ContactSelectionScreen from '../screens/contactSelection';
import EnterAmountScreen from '../screens/enterAmount';
import GiftCategoryScreen from '../screens/giftCategory';
import MessageScreen from '../screens/message';
import ConfirmationScreen from '../screens/confirmation';
import OTPScreen from '../screens/otp';
import IVRScreen from '../screens/ivr';
import SuccessScreen from '../screens/success';

// Marketplace
import StoreSearch from '../screens/storeSearch';
import StoreProductDetails from '../screens/storeProductDetails';
import storeCart from '../screens/storeCart';

const Stack = createNativeStackNavigator();

export const GiftRoutes = () => {
  return (
    <GiftProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
        }}>
        <Stack.Screen name={PRV_Routes.GIFT.INTRO} component={IntroScreen} />
        <Stack.Screen
          name={PRV_Routes.GIFT.DASHBOARD}
          component={DashboardScreen}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.DETAILS}
          component={GiftDetailsScreen}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.CONTACT_SELECTION}
          component={ContactSelectionScreen}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.ENTER_AMOUNT}
          component={EnterAmountScreen}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.GIFT_CATEGORY}
          component={GiftCategoryScreen}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.MESSAGE}
          component={MessageScreen}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.CONFIRMATION}
          component={ConfirmationScreen}
        />
        <Stack.Screen name={PRV_Routes.GIFT.OTP} component={OTPScreen} />
        <Stack.Screen name={PRV_Routes.GIFT.IVR} component={IVRScreen} />
        <Stack.Screen
          name={PRV_Routes.GIFT.SUCCESS}
          component={SuccessScreen}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.STORE_SEARCH}
          component={StoreSearch}
        />
        <Stack.Screen
          name={PRV_Routes.GIFT.STORE_PRODUCT_DETAILS}
          component={StoreProductDetails}
        />
        <Stack.Screen name={PRV_Routes.GIFT.STORE_CART} component={storeCart} />
      </Stack.Navigator>
    </GiftProvider>
  );
};
