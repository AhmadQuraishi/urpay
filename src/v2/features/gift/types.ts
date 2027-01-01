import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

export interface GiftStackParamList {
  [PRV_Routes.GIFT.INTRO]: undefined;
  [PRV_Routes.GIFT.DASHBOARD]: undefined;
  [PRV_Routes.GIFT.CONTACT_SELECTION]: undefined;
  [PRV_Routes.GIFT.GIFT_CATEGORY]: undefined;
  [PRV_Routes.GIFT.ENTER_AMOUNT]: undefined;
  [PRV_Routes.GIFT.CONFIRMATION]: {
    amount: string;
  };
  [PRV_Routes.GIFT.OTP]: {
    amount: string;
  };
  [PRV_Routes.GIFT.SUCCESS]: {
    amount: string;
  };
}

export type GiftNavigation = NativeStackNavigationProp<GiftStackParamList>;
