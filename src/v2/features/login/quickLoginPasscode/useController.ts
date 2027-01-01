import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUniqueIdSync } from 'react-native-device-info';

// Utils and API
import { Util, crashlyticsLogs, crashlyticsRecordError } from 'urpay/utils';
import API from 'urpay/api';
import AppContext, { LOGIN_DATA } from 'urpay/utils/AppContext';
import { PublicRoutes } from 'src/v2/routes/RoutesList';

// Redux
import { SetToast, SetLoginProcessDataAction } from 'urpay/redux/redux.actions';
import {
  getForceUpdateBio,
  getLoginPendingTermsAndConditionVersion,
  getMobile,
  getPoiNumber,
} from 'src/redux/redux.selectors';

// Hooks and Utils
import { useAuthController } from 'src/v2/hooks/useAuthController';
import { checkPasscodeFlow, removeDevice } from '../utils/loginPreferences';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import { ForgetPasswordScreens } from '../../forgetPassword';
import delay from 'lodash/delay';

// Types
interface ErrorType {
  errorCode?: string;
}

interface APIResponseType {
  errorCode?: string;
  body?: any;
}

interface RouteParams {
  acceptTerms?: boolean;
}

export const useController = () => {
  // Hooks
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute();

  // Route params
  const { acceptTerms } = (route.params as RouteParams) || {};

  // Selectors
  const loginMobile = useSelector(getMobile);
  const pendingTermsAndConditionVersion = useSelector(
    getLoginPendingTermsAndConditionVersion
  );
  const loginPoiNumber = useSelector(getPoiNumber);
  const forceUpdateBio = useSelector(getForceUpdateBio);

  // Auth controller
  const { navigationAction, navigationProcess } = useAuthController();

  // State
  const [submitting, setSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showDisclimar, setShowDisclimar] = useState(false);
  const [canUseBio, setCanUseBio] = useState(false);
  const [resetFields, setResetFields] = useState(false);
  const [unlinking, setUnlinking] = useState(false);

  // Refs
  const incorrectPasscodeCounterRef = useRef(0);
  const unlinkModalRef = useRef<InfoModelRef>(null);

  // Effects
  useEffect(() => {
    API.lastLoginDate = null as any;
    getDetailsFromLocalStorage();
    canUseBiometric();
  }, []);

  const resetPasscodeFields = useCallback(() => {
    setResetFields(true);
    delay(() => setResetFields(false), 250);
  }, []);

  // Helper functions
  const removeDeviceHandler = async (deviceId: string) => {
    try {
      let poi = AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true);
      const response = await API.API_Calls.Authentication.removeDevice({
        poiNumber: `${poi}`,
        removalType: 'TRUSTED',
        deviceId: getUniqueIdSync(),
      });
      if (response.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'warning', false)
        );
        return;
      }
      dispatch(SetToast(t('profile.messages.2'), 'success'));
      await removeAsync();
    } catch (e: any) {
      console.error(e);
      removeAsync();
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
    }
  };

  const removeAsync = async () => {
    await Util.SharedProcess.Logout();
    dispatch(SetToast(t('general.messages.22'), 'success'));
    navigation.navigate(PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION);
  };

  const getDetailsFromLocalStorage = async () => {
    try {
      const [name, poi, mobile] = await Promise.all([
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.NAME, true),
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true),
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.MOBILE, true),
      ]);

      if (poi && mobile?.mobile) {
        dispatch(
          SetLoginProcessDataAction({
            poiNumber: `${poi}`,
            mobile: mobile.mobile,
          })
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const canUseBiometric = async () => {
    AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO).then((res) => {
      if (res === 'true') {
        setCanUseBio(true);
      } else {
        setCanUseBio(false);
      }
    });
  };

  // Main passcode submission handler
  const onSubmit = useCallback(
    async (passcode: string) => {
      return new Promise(async (resolve, reject) => {
        const deviceToken = AppContext.get(
          Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN,
          true
        );

        API.setHeaderData({ deviceToken: deviceToken?.deviceToken });
        try {
          setSubmitting(true);
          if (acceptTerms) {
            if (!loginPoiNumber) {
              return;
            }
            const termsResponse =
              await API.API_Calls.Authentication.acceptNewTermsBeforeLogin({
                poi: {
                  poiNumber: loginPoiNumber,
                  poiType: Util.Functions.GetIDType(loginPoiNumber),
                },
                passCode: passcode,
                termsVersion: pendingTermsAndConditionVersion,
              });
            if (termsResponse.withError === true) {
              dispatch(
                SetToast(API.getErrorMessage(termsResponse.errorCode), 'danger')
              );
              resetPasscodeFields();
              reject();
              return;
            }
          }

          await Util.SharedProcess.softLogin({
            passcode: passcode,
            lang: i18n.language,
          });

          dispatch(SetLoginProcessDataAction({ passcode }));
          const consumerId = `${AppContext.get(
            Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID,
            true
          )}`;
          if (forceUpdateBio === true) {
            try {
              await Util.Functions.EnabledBio(consumerId, passcode);
            } catch (e) {
              crashlyticsLogs(
                'When Functions EnabledBio Failed - In quickLoginPasscode.js'
              );
              crashlyticsRecordError(e as Error);
              console.error('LoginProcess', e);
            }
          }
          setSubmitting(false);

          await navigationAction();
          resolve(undefined);
        } catch (e: any) {
          resetPasscodeFields();
          checkPasscodeFlow({
            e,
            incorrectPasscodeCounterRef,
            setShowDisclimar,
            dispatch,
          });
          incorrectPasscodeCounterRef.current == 2
            ? setIsOpen(true)
            : setIsOpen(false);

          setSubmitting(false);
          const error = e as APIResponseType;
          if (error?.errorCode === 'E430266') {
            dispatch(
              SetLoginProcessDataAction({
                pendingTermsAndConditionVersion:
                  error.body.pendingTermsAndConditionVersion || null,
              })
            );
            navigation?.navigate(
              PublicRoutes.AUTHENTICATION.TERMS_AND_CONDITIONS
            );
            reject();
            return;
          }

          reject();
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));

          crashlyticsLogs(
            'When SharedProcess LoginProcess Failed - In quickLoginPasscode.js'
          );
          crashlyticsRecordError(e);
        } finally {
          setSubmitting(false);
        }
      });
    },
    [
      loginPoiNumber,
      acceptTerms,
      pendingTermsAndConditionVersion,
      dispatch,
      resetPasscodeFields,
    ]
  );

  // Forgot password handlers
  const onOTPForgetPassword = useCallback(async () => {
    const { poiNum, mobile } = AppContext.get(LOGIN_DATA, true) || {};
    try {
      dispatch(
        SetLoginProcessDataAction({
          otpPurpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN,
        })
      );
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: mobile || loginMobile,
        poiNumber: poiNum || loginPoiNumber,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      } else {
        API.setHeaderData({ otpToken: response.body.OTPToken });

        dispatch(
          SetLoginProcessDataAction({
            mobile: mobile || loginMobile,
            poiNumber: poiNum || loginPoiNumber,
            otpRef: response.body.OTPReference,
            otpToken: response.body.OTPToken,
            otpPurpose:
              Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
          })
        );
        setSubmitting(false);
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.ForgotPasscode as never
        );
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      setSubmitting(false);
      return;
    } finally {
      setSubmitting(false);
      resetPasscodeFields();
    }
  }, [loginMobile, loginPoiNumber, dispatch, resetPasscodeFields]);

  const onForgotPassword = useCallback(async () => {
    try {
      setSubmitting(true);
      const rulesInquiry =
        await API.API_Calls.Authentication.passwordResetRulesInquiry({
          mobileNumber: loginMobile,
          poiNumber: loginPoiNumber,
          isLogedIn: true,
        } as any);
      if (rulesInquiry.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger')
        );
        setSubmitting(false);
        return;
      }

      if (!rulesInquiry.isAllowed) {
        dispatch(
          SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger')
        );
        setSubmitting(false);
        return;
      }

      if (rulesInquiry?.validationFields?.length) {
        dispatch(
          SetLoginProcessDataAction({
            requiredFields: rulesInquiry.validationFields,
          })
        );
        if (rulesInquiry.isOTPRequired) {
          return onOTPForgetPassword();
        }
        setSubmitting(false);
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.ForgotPasscode as never,
          {
            screen: ForgetPasswordScreens.QUESTION,
          }
        );
      } else {
        if (rulesInquiry.isOTPRequired) {
          return onOTPForgetPassword();
        }

        const authorizedState =
          await API.API_Calls.Authentication.passwordResetAuthorization({
            mobileNumber: loginMobile,
            poiNumber: loginPoiNumber,
            validationFields: [],
          } as any);
        if (authorizedState.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(authorizedState.errorCode), 'danger')
          );
          setSubmitting(false);
          return;
        }
        setSubmitting(false);
        API.setHeaderData({ otpToken: authorizedState.body.OTPToken });
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.ForgotPasscode as never,
          {
            screen: ForgetPasswordScreens.PASSCODE,
          }
        );
      }
    } catch (e: any) {
      
      console.error('passwordResetAuthorization', e);
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    } finally {
      resetPasscodeFields();
      setSubmitting(false);
    }
  }, [resetPasscodeFields, loginMobile, loginPoiNumber, dispatch, onOTPForgetPassword]);

  /**
   * The header action unlinks this device rather than ending a session, so it
   * asks for confirmation first — same sheet the Privacy & Security entry uses.
   */
  const removeLogin = () => {
    unlinkModalRef.current?.open();
  };

  const confirmUnlink = async () => {
    setUnlinking(true);
    await removeDevice({ dispatch, navigation, incorrectPasscodeCounterRef });
    setUnlinking(false);
    // no-op once the device removal has taken the user back to registration
    unlinkModalRef.current?.close();
  };

  return {
    submitting,
    onSubmit,
    onForgotPassword,
    removeLogin,
    confirmUnlink,
    unlinkModalRef,
    unlinking,
    canUseBio,
    isOpen,
    showDisclimar,
    incorrectPasscodeCounterRef,
    resetFields,
  };
};
