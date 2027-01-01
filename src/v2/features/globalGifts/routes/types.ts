import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type GlobalGiftsStackParamList = {
  [PrivateRoutes.GLOBAL_GIFTS.SELECT_COUNTRY]: undefined;
  [PrivateRoutes.GLOBAL_GIFTS.MARKET]: any;
  [PrivateRoutes.GLOBAL_GIFTS.PRODUCT_DETAILS]: any;
  [PrivateRoutes.GLOBAL_GIFTS.RECEIVER_DETAILS]: any;
  [PrivateRoutes.GLOBAL_GIFTS.REVIEW_ORDER]: any;
  [PrivateRoutes.GLOBAL_GIFTS.OTP]: any;
  [PrivateRoutes.GLOBAL_GIFTS.ORDER_SUCCESS]: any;
  [PrivateRoutes.GLOBAL_GIFTS.ORDER_DETAILS]: any;
  [PrivateRoutes.GLOBAL_GIFTS.ORDER_HISTORY]: undefined;
};

export type GlobalGiftsNavProp =
  NativeStackNavigationProp<GlobalGiftsStackParamList>;
