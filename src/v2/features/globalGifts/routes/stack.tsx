import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { GlobalGiftsStackParamList } from 'src/v2/features/globalGifts/routes/types';
import SelectCountry from 'src/v2/features/globalGifts/screens/selectCountry';
import Market from 'src/v2/features/globalGifts/screens/market';
import ProductDetails from 'src/v2/features/globalGifts/screens/productDetails';
import ReceiverDetails from 'src/v2/features/globalGifts/screens/receiverDetails';
import ReviewOrder from 'src/v2/features/globalGifts/screens/reviewOrder';
import OTP from 'src/v2/features/globalGifts/screens/otp';
import OrderSuccess from 'src/v2/features/globalGifts/screens/orderSuccess';
import OrderDetails from 'src/v2/features/globalGifts/screens/orderDetails';
import OrderHistory from 'src/v2/features/globalGifts/screens/orderHistory';

const Stack = createNativeStackNavigator<GlobalGiftsStackParamList>();

export const GlobalGiftsRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.SELECT_COUNTRY}
        component={SelectCountry}
      />
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.MARKET}
        component={Market}
      />
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.PRODUCT_DETAILS}
        component={ProductDetails}
      />
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.RECEIVER_DETAILS}
        component={ReceiverDetails}
      />
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.REVIEW_ORDER}
        component={ReviewOrder}
      />
      <Stack.Screen name={PrivateRoutes.GLOBAL_GIFTS.OTP} component={OTP} />
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.ORDER_SUCCESS}
        component={OrderSuccess}
      />
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.ORDER_DETAILS}
        component={OrderDetails}
      />
      <Stack.Screen
        name={PrivateRoutes.GLOBAL_GIFTS.ORDER_HISTORY}
        component={OrderHistory}
      />
    </Stack.Navigator>
  );
};
