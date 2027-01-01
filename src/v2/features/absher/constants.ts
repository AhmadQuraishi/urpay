import {Linking, Platform} from 'react-native';

export const absherAppUri = Platform.select({
  ios: 'absher://i/authenticator',
  android: 'absher://i/authenticator',
});

export const absherStoreUrl = Platform.select({
  ios: 'https://apps.apple.com/app/id1004966456',
  android: 'https://play.google.com/store/apps/details?id=sa.gov.moi',
});

export const isAbsherAppInstalled = async (): Promise<boolean> =>
  await Linking.canOpenURL(absherAppUri ?? '');

export const SESSION_DURATION_SECONDS = 300; // 5 minutes
export const RETRY_ENABLE_AFTER_SECONDS = 120; // 2 minutes elapsed before Try Again is enabled
export const RETRY_COOLDOWN_SECONDS = 60; // 1 minute cooldown after each retry
export const MAX_RETRY_ATTEMPTS = 2;
export const MAX_DAILY_ATTEMPTS = 3;
