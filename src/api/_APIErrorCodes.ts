// @flow
import { Dynatrace } from '@dynatrace/react-native-plugin';
import {
  getCrashlytics,
  log,
  recordError,
} from '@react-native-firebase/crashlytics';

import { Util } from 'src/util';
import AppContext from 'src/util/AppContext';

import {
  DBErrors,
  EngineErrors,
  ErrorMappingErrors,
  FrameworkErrors,
} from './_errorCodesList';
import i18n from '../i18next/i18n';

class _APIErrorCodes {
  CODES = {
    ...FrameworkErrors,
    ...ErrorMappingErrors,
    ...EngineErrors,
    ...DBErrors,
  };

  constructor() {}

  initializeLanguage() {
    this.CODES = {
      ...FrameworkErrors,
      ...ErrorMappingErrors,
      ...EngineErrors,
      ...DBErrors,
    };
  }

  /**
   * function taking error code and the cached error and return the mapped message
   * @param error
   * @param e
   * @returns {string|*}
   */
  getErrorMessage = (error: string = '', e: string = '') => {
    error = error?.replace('FS_', ''); //remove the Portal_ which can be added in case the error code is handle from staff portal
    if (i18n.exists(`errorCodes.${error}`)) {
      try {
        const errorMessage = i18n.t(`errorCodes.${error}`);
        return { message: errorMessage, errorCode: error };
      } catch (err) {
        console.error('getErrorMessage error handling', err);
        return {
          message: i18n.t('errorCodes.somethingWrong'),
          errorCode: error,
        };
      }
    } else {
      try {
        console.error('getErrorMessage', e);
        const crashlyticsInstance = getCrashlytics();
        log(crashlyticsInstance, error);
        if (e) {
          log(crashlyticsInstance, JSON.stringify(e));
        }
        recordError(crashlyticsInstance, new Error('Missing Error Code'));
        return {
          message: i18n.t('errorCodes.somethingWrong'),
          errorCode: error,
        };
      } catch (err) {
        console.error('getErrorMessage catch block error', err);
        return {
          message: i18n.t('errorCodes.somethingWrong'),
          errorCode: error,
        };
      }
    }
  };

  /**
   * check if the response start with 'I' which means it's a success response or not.
   * it will return null incase of success and return the status code in case of failed
   * @param code
   * @param description
   * @returns {null|*}
   */
  validateResponse(response) {
    if (!response) {
      return '00';
    }
    const { code } = response.status;
    if (code.substring(0, 1) !== 'I') {
      return code;
    } else {
      return null;
    }
  }

  /**
   * Amend the original error code if it's configured on FireStore, to avoid intermediate manual handling of the error code.
   * @param errorCode
   */
  generateFSErrorCode(errorCode: string) {
    const config =
      AppContext.get(Util.Constants.MMKV_KEYS.ERRORS_CONFIG, true) || {};

    if (config[errorCode]?.titleId) {
      errorCode = `FS_${errorCode}`;
    }
    return errorCode;
  }

  /**
   * used to handle the catch errors from the API.
   * all the responses not have 200 code will use this function.
   * @param e
   * @returns {{withError: boolean, errorCode: *}}
   */
  getErrorCodeFromCatch(e) {
    const header = e?.response?.data?.header;
    if (header) {
      let errorCode = header.statusCode || header.status?.code;
      const error: any = {
        withError: true,
        body: e.response?.data?.body,
        errorCode: this.generateFSErrorCode(errorCode),
      };
      if (!header?.statusCode) {
        error.description = header.status?.description;
      }
      return error;
    } else {
      return e;
    }
  }
}

export default _APIErrorCodes;
