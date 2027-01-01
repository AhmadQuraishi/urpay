import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {
  PremiumPeriodType,
  PremiumSubscriptionsResType,
  PremiumValidateResType,
} from 'src/v2/features/premium/api/premium.types';

type CommonParams = {
  totalAmount: number | string;
  periodCode: string;
  isSignatureIssued: boolean;
  pin: string;
  activePlanCode?: string;
};

export type PremiumStackParamList = {
  [PrivateRoutes.PREMIUM.PLANS]: {
    premiumInfo?: PremiumSubscriptionsResType;
  };
  [PrivateRoutes.PREMIUM.ONBOARDING]: undefined;
  [PrivateRoutes.PREMIUM.BENEFITS]: {minAmount: number};
  [PrivateRoutes.PREMIUM.BENEFITS_FLAT]: undefined;
  [PrivateRoutes.PREMIUM.CONFIRMATION]: {
    info: PremiumValidateResType | {};
    plan: PremiumPeriodType;
    activePlanCode?: string;
  };
  [PrivateRoutes.PREMIUM.OTP]: CommonParams;
  [PrivateRoutes.PREMIUM.SETTINGS]: {
    premiumInfo: PremiumSubscriptionsResType;
  };
  [PrivateRoutes.PREMIUM.SUCCESS]:
    | {
        amount?: number | string;
        activePlanCode?: string;
        isSignatureIssued?: boolean;
      }
    | undefined;
  [PrivateRoutes.PREMIUM.TERMS]: {
    callback?: (flag: boolean) => void;
    url?: string;
  };
  [PrivateRoutes.PREMIUM.SET_PIN]: CommonParams;
  [PrivateRoutes.PREMIUM.CONFIRM_PIN]: CommonParams;
};

export type PremiumNavigationProp =
  NativeStackNavigationProp<PremiumStackParamList>;
