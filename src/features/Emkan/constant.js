// @flow

import {Platform} from 'react-native';
import type {EmkanApplicationStep} from './types';

export class Constants {
  onboarding_card_bg: string = '#081C4566';
  MONTHLY_EXPENSES_EXCLUDED_KEYS: string[] = [
    'familyMembersWithEducationalFees',
    'loanWithOtherBank',
    'bankLoan',
  ];
  STEPS: Record<EmkanApplicationStep, number> = {
    PERSONAL_INFORMATION: 0,
    EMPLOYER_INFORMATION: 1,
    INCOME_INFORMATION: 2,
    MONTHLY_EXPENSES: 3,
    REVIEW_APPLICATION: 4,
    OTP_VERIFICATION: 5,
    REQUIRED_FILES: 6,
    APPLICATION_SUCCESS: 7,
  };
  EMKAN_SCHEME_URI: string = Platform.select({
    ios: 'emkanapp://',
    android: 'emkanapp://',
  });
  EMKAN_STORE_URL: string = Platform.select({
    ios: 'https://apps.apple.com/app/id1508990688?mt=8',
    android:
      'https://play.google.com/store/apps/details?id=com.emkanapp&hl=en&gl=US&pli=1',
  });
}

const Const: Constants = new Constants();
export default Const;
