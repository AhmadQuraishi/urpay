import {Util} from './index';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from './constants';

const STORAGE_KEY = Constants.ASYNC_STORAGE_KEYS.LOCAL_VERSIONS;

export const setDynamicVersion = async (key, item) => {
  const newDynamicVersions = (await getDynamicVersion()) ?? {};
  newDynamicVersions[key] = item;
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newDynamicVersions));
};

export const getDynamicVersion = async (key = '') => {
  const item = await AsyncStorage.getItem(STORAGE_KEY);
  if (item) {
    const parsed = JSON.parse(item);
    return key ? parsed[key] : parsed;
  }
  return null;
};
