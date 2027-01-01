import getTestId from 'urpay/utils/getTestId';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';

export const storeRecentServiceData = async (newItem, keyProperty = 'id') => {
  try {
    const existingData = await AsyncStorage.getItem('recentService');
    let dataArray = existingData ? JSON.parse(existingData) : [];
    const existingItemsSet = new Set(
      dataArray.map((item) => item[keyProperty])
    );

    if (!existingItemsSet.has(newItem[keyProperty])) {
      dataArray.unshift(newItem);
      if (dataArray.length > 3) {
        dataArray.pop();
      }
      const jsonData = JSON.stringify(dataArray);
      await AsyncStorage.setItem('recentService', jsonData);
    }
  } catch (error) {
    console.error('Error storing data', error);
  }
};

export const getRecentServices = async (updateStateFunction, servicesList) => {
  try {
    const jsonValue = await AsyncStorage.getItem('recentService');
    const dataFromStorage = jsonValue != null ? JSON.parse(jsonValue) : [];
    const filteredData = servicesList.filter((item) => {
      return dataFromStorage.find((service) => service.id === item.id);
    });
    updateStateFunction(filteredData.reverse());
  } catch (e) {
    console.error('Error reading from AsyncStorage', e);
  }
};

export const redirectUserToNafath = ({userTier}) => {
  if (
    ![
      Util.Constants.TIERS_LIST.C,
      Util.Constants.TIERS_LIST.PAYROLL_ID,
      Util.Constants.TIERS_LIST.D,
      Util.Constants.TIERS_LIST.VISITOR,
      Util.Constants.TIERS_LIST.PREMIUM,
      Util.Constants.TIERS_LIST.FAMILY,
    ].includes(userTier)
  ) {
    return true;
  }
};
