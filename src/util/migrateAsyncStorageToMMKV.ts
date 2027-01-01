import AsyncStorage from '@react-native-async-storage/async-storage';
import AppContext from './AppContext';
import {Util} from '.';
import {mmkvOldStorage} from 'urpay/hooks';

const transformers: Record<string, (value: string) => any> = {
  [Util.Constants.ASYNC_STORAGE_KEYS.MOBILE]: (value) => ({mobile: value}),
  [Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN]: (value) => ({
    deviceToken: value,
  }),
  [Util.Constants.ASYNC_STORAGE_KEYS.POI]: (value) => new String(value),
};

// List of keys to migrate from AsyncStorage
const keysToMigrate: string[] = [
  Util.Constants.ASYNC_STORAGE_KEYS.MOBILE,
  Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN,
  Util.Constants.ASYNC_STORAGE_KEYS.WALLET_ID,
  Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID,
  Util.Constants.ASYNC_STORAGE_KEYS.POI,
  Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_DETAILS,
  Util.Constants.ASYNC_STORAGE_KEYS.USER_DETAILS,
  Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_DETAILS_DATA,
];

export const migrateAsyncStorageToMMKV = async (): Promise<void> => {
  //dont touch
  try {
    for (const key of keysToMigrate) {
      //   const mmkvValue = mmkv.getString(key);
      const storedData = AppContext.get(key, true);
      // Only migrate if MMKV does not already have this key
      if (!storedData) {
        const asyncValue = await AsyncStorage.getItem(key);
        if (asyncValue !== null) {
          const transformer = transformers[key];
          const valueToStore = transformer
            ? transformer(asyncValue)
            : asyncValue;
          AppContext.put(key, valueToStore, true);
        }
      }
    }
  } catch (error) {
    console.error('[Migration Error]', error);
  }
};

export const migrateToSecureStorage = () => {
  //dont touch
  try {
    const keys = mmkvOldStorage.getAllKeys();
    console.log('MMKV Migration: Found keys:', keys);

    keys?.forEach?.((key) => {
      const value =
        mmkvOldStorage.getString(key) ??
        mmkvOldStorage.getNumber(key) ??
        mmkvOldStorage.getBoolean(key);
      if (value !== undefined && value !== null) {
        AppContext.put(key, value, true);
      }
    });

    mmkvOldStorage.clearAll();

    console.log('MMKV Migration completed successfully.');
  } catch (error) {
    console.error('MMKV Migration failed:', error);
  }
};
