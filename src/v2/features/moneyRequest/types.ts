import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

export interface MoneyRequestStackParamList {
  [PRV_Routes.MONEY_REQUEST.DASHBOARD_HOME]:
    | undefined
    | {
        initialTab?: 'received' | 'sent';
      };
  [PRV_Routes.MONEY_REQUEST.CONTACT_SELECTION]: undefined;
  [PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT]: undefined;
  [PRV_Routes.MONEY_REQUEST.REQUEST_DETAILS]: undefined;
  [PRV_Routes.MONEY_REQUEST.NOTES]: undefined;
  [PRV_Routes.MONEY_REQUEST.CONFIRMATION]: undefined;
  [PRV_Routes.MONEY_REQUEST.OTP]: undefined;
  [PRV_Routes.MONEY_REQUEST.SUCCESS]: undefined;
  [PRV_Routes.MONEY_REQUEST.UNSAVED_NUMBER]: undefined;
  [PRV_Routes.MONEY_REQUEST.ENTER_NAME]: undefined;
  [PRV_Routes.MONEY_REQUEST.REQUEST_VIEWER]: {id: string};
}

export type MoneyRequestNavigation = NativeStackNavigationProp<MoneyRequestStackParamList>;

/**
 * Contact Types
 */
export type ContactType = {
  mobile: string;
  name?: {
    ar: string;
    en: string;
  };
  firstName?: string;
  lastName?: string;
  middleName?: string;
  fullName?: string;
  mobileLabel?: string;
  email?: any[];
  img?: string;
  letterThum?: string;
  isURPay?: boolean;
  tier?: string;
  nationality?: string;
};

/**
 * Selected Contact with amount (for multi-select)
 */
export type SelectedContactType = ContactType & {
  amount?: string; // Amount for this specific contact (in multi-select scenario)
};

/**
 * Multi-contact data structure
 */
export type MultiContactData = {
  contacts: Array<{
    mobile: string;
    name: string;
    amount: string;
    currency: string;
    nationality?: string;
  }>;
  total: number;
};
