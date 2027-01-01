import {useRef, useState, useCallback, useEffect} from 'react';
import {Keyboard} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
// Utils and API
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {
  ClearLoginProcessDataAction,
  SetToast,
  SetLoginProcessDataAction,
} from 'src/redux/redux.actions';
import AppContext, {
  LOGIN_DATA,
  USER_PRE_LOGIN_DETAILS,
} from 'urpay/utils/AppContext';
import {setUserMobileInCrashlytics} from 'urpay/utils/FUNC/crashlyticsUtils';
import {ChangeMobileSheetRef} from '../../changeMobileNumber';
import Env from 'urpay/env';

// Types
interface LoginFormValues {
  mobile: string;
  id: string;
}

interface RegistrationInfo {
  isRegistered: boolean;
  isMobileChanged: boolean;
}

interface ErrorType {
  errorCode?: string;
}

export const useController = () => {
  // Hooks
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  // Refs
  const alertRef = useRef<ChangeMobileSheetRef>(null);

  // State
  const [values, setValues] = useState<[LoginFormValues, any] | null>(null);
  const [mobile, setMobile] = useState<string>('');
  const [isCheckAccount, setIsCheckAccount] = useState<boolean>(false);
  const [currentEnv, setCurrentEnv] = useState<string>('');

  // Get environments from AppContext
  const envs = AppContext.get(
    Util.Constants.ASYNC_STORAGE_KEYS.ENVIRONMENTS_DATA,
    true
  );
  const isSITBundle = Env.isSITBundle();
  const environments = isSITBundle
    ? (envs ?? [])?.map?.((item: {label: string; env: string}) => ({
        label: item.label,
        value: item.env,
      }))
    : [];

  // Initialize environment and login process data
  useEffect(() => {
    initEnv();

    dispatch(
      SetLoginProcessDataAction({
        isChangeMobile: false,
        isChangeMobileRequireVerification: false,
        isDefault: false,
      })
    );
  }, [dispatch]);
  const initEnv = async () => {
    try {
      const env = await Env.getActiveEnv();
      if (env) {
        await Env.setEnvironment(env);
        setCurrentEnv(env);
      }
    } catch (error) {
      console.log('Error getting active env:', error);
    }
  };
  // Handle environment change
  const handleEnvChange = useCallback(async (envName: string) => {
    try {
      await Env.setEnvironment(envName);
      setCurrentEnv(envName);
    } catch (error) {
      console.log('Error setting environment:', error);
    }
  }, []);

  // Handle mobile change validation
  const handleChangeMobile = useCallback(
    async (value: LoginFormValues) => {
      // Try to get actions from values state, if available
      const actions = values?.[1];
      try {
        const mobileNumber = (
          Util.Constants.COUNTRY_CODE + value?.mobile.substring(1)
        ).trim();

        const response =
          await API.API_Calls.Authentication.validateMobileChange({
            consumerId: value?.id?.trim(),
            newMobileNumber: mobileNumber,
          });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          if (actions && typeof actions.setSubmitting === 'function') {
            actions.setSubmitting(false);
          }
          return false;
        } else {
          setMobile(mobileNumber);
          setIsCheckAccount(
            response.body.changeRule ===
              API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES
                .VERIFICATION_REQUIRED_BY_PARENT
          );
        }

        if (
          response.body.changeRule ===
          API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.NOT_ALLOWED
        ) {
          dispatch(SetToast(t('authentication.messages.31'), 'warning'));
          if (actions && typeof actions.setSubmitting === 'function') {
            actions.setSubmitting(false);
          }
          return false;
        } else if (
          response.body.changeRule ===
          API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.ALLOWED
        ) {
          dispatch(
            SetLoginProcessDataAction({
              isChangeMobile: true,
              isChangeMobileRequireVerification: false,
              isDefault: true,
            })
          );
        } else if (
          response.body.changeRule ===
            API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES.VERIFICATION_REQUIRED ||
          response.body.changeRule ===
            API.CONSTANTS.VALIDATE_CHANGE_MOBILE_RULES
              .VERIFICATION_REQUIRED_BY_PARENT
        ) {
          dispatch(
            SetLoginProcessDataAction({
              isChangeMobile: true,
              isChangeMobileRequireVerification: true,
              isDefault: false,
            })
          );
        } else {
          dispatch(SetLoginProcessDataAction({isChangeMobile: undefined}));
          dispatch(SetToast('Something wrong', 'danger'));
          if (actions && typeof actions.setSubmitting === 'function') {
            actions.setSubmitting(false);
          }
          return false;
        }
        // If we reach here, do not setSubmitting(false) because the flow continues
        return true;
      } catch (e) {
        const error = e as ErrorType;
        dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'danger'));
        if (actions && typeof actions.setSubmitting === 'function') {
          actions.setSubmitting(false);
        }
        return false;
      }
    },
    [dispatch, t, values]
  );

  // OTP and navigation logic
  const otpAndNavigate = useCallback(
    async (
      mobileNumber: string,
      id: string,
      registrationInfo: RegistrationInfo,
      actions: any,
      isKid?: boolean
    ) => {
      // try {
      const preLoginDetails = AppContext.get(USER_PRE_LOGIN_DETAILS, true);
      let otpPurpose;
      if (registrationInfo.isMobileChanged === true) {
        if (preLoginDetails?.forceResetPasscode && preLoginDetails?.hasUser) {
          otpPurpose =
            Util.Constants.OTP_GENERATION_PURPOSE
              .FAST_ONBOARD_FIRST_LOGIN_WITH_NAFATH;
        } else {
          otpPurpose = isKid
            ? Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_KIDS_CHANGE_MOBILE
            : Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN_NEW_MOBILE;
        }
      } else {
        otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN;
      }

      API.setHeaderData({otpToken: undefined});
      const data: any = {
        mobileNumber: mobileNumber,
        purpose: otpPurpose,
      };

      if (
        otpPurpose === Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN ||
        otpPurpose ===
          Util.Constants.OTP_GENERATION_PURPOSE
            .FAST_ONBOARD_FIRST_LOGIN_WITH_NAFATH
      ) {
        data.poiNumber = id;
      }

      if (actions && typeof actions.setSubmitting === 'function') {
        actions.setSubmitting(false);
      }

      dispatch(
        SetLoginProcessDataAction({
          mobile: mobileNumber,
          poiNumber: id,
          otpPurpose: otpPurpose,
          isKid: isKid,
          isChangeMobile: registrationInfo.isMobileChanged,
        })
      );

      alertRef.current?.close();
      navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN_OTP, data);
    },
    [dispatch, navigation]
  );

  // Main login handler
  const onLogin = useCallback(
    async (formData: any, actions: any) => {
      const formValues = formData as LoginFormValues;
      const mobileNumber = (
        Util.Constants.COUNTRY_CODE + formValues.mobile.substring(1)
      ).trim();

      Keyboard.dismiss();
      setValues([formValues, actions]);
      AppContext.put(LOGIN_DATA, {mobile: mobileNumber}, true);
      setUserMobileInCrashlytics(mobileNumber);

      let registrationInfo: RegistrationInfo;
      let preLoginResponse;

      try {
        preLoginResponse = await API.API_Calls.Authentication.preLogin({
          mobile: mobileNumber,
          poiNum: formValues.id?.trim(),
        });

        if (preLoginResponse.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(preLoginResponse.errorCode), 'danger')
          );
          if (actions && typeof actions.setSubmitting === 'function') {
            actions.setSubmitting(false);
          }
          return;
        } else if (preLoginResponse.body.isRegistered === true) {
          registrationInfo = {
            isRegistered: true,
            isMobileChanged: preLoginResponse.body.isMobileChanged,
          };
        } else {
          registrationInfo = {
            isRegistered: false,
            isMobileChanged: false,
          };
        }
        AppContext.put(USER_PRE_LOGIN_DETAILS, preLoginResponse.body, true);

        AppContext.put(
          Util.Constants.ASYNC_STORAGE_KEYS.ONBOARDING_SOURCE,
          preLoginResponse.body?.forceResetPasscode
            ? Util.Constants.ONBOARDING_CONSTANTS.FAST_ONBOARDING
            : Util.Constants.ONBOARDING_CONSTANTS.REGULAR_ONBOARDING,
          true
        );
      } catch (e) {
        const error = e as ErrorType;
        dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'warning'));
        if (actions && typeof actions.setSubmitting === 'function') {
          actions.setSubmitting(false);
        }
        return;
      }

      if (
        registrationInfo.isRegistered === true &&
        registrationInfo.isMobileChanged === true
      ) {
        await handleChangeMobile(formValues).then((res) => {
          if (res === false) {
            return;
          } else {
            if (actions && typeof actions.setSubmitting === 'function') {
              actions.setSubmitting(false);
            }
            // defer so it doesn't race with the keyboard dismiss animation
            requestAnimationFrame(() => alertRef.current?.open());
          }
        });
      } else if (registrationInfo.isRegistered === true) {
        return otpAndNavigate(
          mobileNumber,
          formValues.id?.trim(),
          registrationInfo,
          actions
        );
        // otpAndNavigate handles setSubmitting(false)
      } else {
        dispatch(
          SetToast(
            'User is not registered, Please register to be able to access the app',
            'warning'
          )
        );
      }
    },
    [dispatch, handleChangeMobile, otpAndNavigate]
  );

  const handleCloseUpdateMobileNumberPopup = useCallback(() => {
    dispatch(ClearLoginProcessDataAction());
  }, [dispatch]);

  return {
    values,
    mobile,
    isCheckAccount,
    alertRef,
    // Environment
    currentEnv,
    environments,
    isSITBundle,
    handleEnvChange,
    // Handlers
    otpAndNavigate,
    onLogin,
    handleCloseUpdateMobileNumberPopup,
  };
};
