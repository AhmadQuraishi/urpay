import { createMMKV } from 'react-native-mmkv';
import Env from 'urpay/env';

export const mmkvStorage = createMMKV({
  id: Env.URPAY_MMKV_ID,
  encryptionKey: Env.URPAY_MMKV_ENCRYPTION_KEY, // Use a secure method to supply/manage this key
});
export const mmkvOldStorage = createMMKV();
