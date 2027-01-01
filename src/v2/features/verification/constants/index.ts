import {Linking, Platform} from 'react-native';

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
  await Linking.canOpenURL(nafathAppUri || '');

export const nafathPurpose = {
  NAFATH_NEEDED: 'NAFATH_NEEDED',
  UPGRADE_TIER: 'UPGRADE_TIER',
  UPDATE_PHONE_NUMBER: 'UPDATE_PHONE_NUMBER',
} as const;

export const nafathSource = {
  PRE_LOGIN: 'PRE_LOGIN',
  AFTER_LOGIN: 'AFTER_LOGIN',
} as const;
