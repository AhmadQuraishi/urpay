import {Linking, Platform} from 'react-native';
import { AppStylesV2 } from 'src/AppV2.style';

export const nafathStoreUrl = Platform.select({
  ios: 'https://apps.apple.com/qa/app/%D9%86%D9%81%D8%A7%D8%B0-nafath/id1598909871',
  android:
    'https://play.google.com/store/apps/details?id=sa.gov.nic.myid&gl=US&pli=1',
});

export const nafathAppUri = Platform.select({
  ios: 'nafath://home',
  android: 'nic://nafath',
});
export const isNafathAppInstalled = async () =>
  await Linking.canOpenURL(nafathAppUri);

export const nafathPurpose = {
  NAFATH_NEEDED: 'NAFATH_NEEDED',
  UPGRADE_TIER: 'UPGRADE_TIER',
  UPDATE_PHONE_NUMBER: 'UPDATE_PHONE_NUMBER',
};

export const nafathSource = {
  PRE_LOGIN: 'PRE_LOGIN',
  AFTER_LOGIN: 'AFTER_LOGIN',
};

export const POLLING_INTERVAL: number = 30000; // 30 seconds
export const MAX_POLLING_ATTEMPTS: number = 6;
export const FETCH_DETAILS_DELAY: number = 3000;
export const SUCCESS_DELAY: number = 3000;
export const BULK_USER_SUCCESS_DELAY: number = 1000;
export const MIN_FETCH_INTERVAL: number = 15; // seconds

export const StepsContents: Array<StepContent> = [
  {
    iconName: require('src/assets/img/nafath.png'),
    TextContent: 'NafathVerf.IconicButton1',
    iconFill: AppStylesV2.content_inverted,
  },
  {
    iconName: 'Mobile',
    TextContent: 'NafathVerf.IconicButton2',
    iconFill: AppStylesV2.content_inverted,
    bgColor: AppStylesV2.primary,
  },
  {
    iconName: 'URPayLogoPic',
    TextContent: 'NafathVerf.IconicButton3',
    iconFill: AppStylesV2.content_inverted,
    bgColor: AppStylesV2.primary,
  },
];

export const NAFATH_REQUEST_STATUS = {
  COMPLETED: 'COMPLETED',
  CORE_CONFIRMATION_FAILED: 'CORE_CONFIRMATION_FAILED',
  CORE_MOBILE_CHANGE_FAILED: 'CORE_MOBILE_CHANGE_FAILED',
  EXPIRED: 'EXPIRED',
  IN_PROGRESS: 'IN_PROGRESS',
  REJECTED: 'REJECTED',
  TRANSFORMATION_VERIFICATION_FAILED: 'TRANSFORMATION_VERIFICATION_FAILED',
};