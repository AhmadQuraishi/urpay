import AppContext, {LOGIN_DATA, USER_MOBILE_NO} from '../AppContext';
import {setCrashlyticsAttribute} from '../crashlytics';

export const setUserMobileInCrashlytics = (mobile?: string): void => {
  const loginData = AppContext.get(LOGIN_DATA, true);
  setCrashlyticsAttribute(USER_MOBILE_NO, mobile || loginData?.mobile);
};
