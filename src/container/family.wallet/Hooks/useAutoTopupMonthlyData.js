//@flow

import getTestId from 'urpay/utils/getTestId';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';
import {useEffect, useState} from 'react';
import {Util} from '../../../util';
import type {AutoTopupMonthlyDay} from '../FamilyWalletAutoTopup/types';

export const useAutoTopupMonthlyData = (): Array<AutoTopupMonthlyDay> => {
  const {t} = useTranslation();
  const [autoTopupMonthDays, setAutoTopupMonthDays] = useState<
    Array<AutoTopupMonthlyDay>,
  >([]);

  useEffect(() => {
    (async () => {
      const mapping = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.AUTO_TOPUP_MONTHLY_DATA
      );
      if (!!mapping) {
        const parsedResult = JSON.parse(mapping);
        const state = Object.keys(parsedResult).map((item) => ({
          value: item,
          label: t(parsedResult[item]),
        }));
        setAutoTopupMonthDays(state);
        return;
      }
      await Util.Functions.fetchRemoteConfig();
      const response = Util.Functions.getRemoteValue(
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.FAMILY_AUTO_TOPUP
      );
      const values = JSON.parse(response);
      await AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.AUTO_TOPUP_MONTHLY_DATA,
        response
      );
      setAutoTopupMonthDays(
        Object.keys(values).map((item) => ({
          value: item,
          label: t(values[item]),
        }))
      );
    })();
  }, [t]);

  return autoTopupMonthDays;
};
