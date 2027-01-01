// @flow
import {useEffect} from 'react';

import {getErrorsConfig} from 'src/database/firestore/managers/Configuration';
import {Util} from 'src/util';
import AppContext from 'src/util/AppContext';
import type {
  ErrorConfigMap,
  ErrorConfigType,
} from 'src/components/customToast/types';

export const useErrorConfig = (): {
  errorsConfigMap: {[string]: ErrorConfigMap} | Object,
} => {
  useEffect(() => {
    const fetchErrorConfig = async () => {
      const config = await getErrorsConfig();
      const errorMap: ErrorConfigMap = {};

      config.forEach((item) => {
        if (item.errorCode) {
          errorMap[item.errorCode] = (item: ErrorConfigType);
        }
      });
      AppContext.put(Util.Constants.MMKV_KEYS.ERRORS_CONFIG, errorMap, true);
    };

    const timeout = setTimeout(fetchErrorConfig, 2000);
    return () => clearTimeout(timeout);
  }, []);

  return {
    errorsConfigMap: AppContext.get(
      Util.Constants.MMKV_KEYS.ERRORS_CONFIG,
      true
    ),
  };
};
