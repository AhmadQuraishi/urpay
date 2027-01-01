import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';
import {ForgetPasswordContext} from '../../context';
import {ForgetPasswordScreens} from '../../types';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetLoginProcessDataAction, SetToast} from 'src/redux/redux.actions';
import {
  getLoginPasscode,
  getMobile,
  getPoiNumber,
  getUserConsumerId,
} from 'urpay/redux/redux.selectors';
import {handleError} from 'urpay/utils/errorHandler';
import {useAuthController} from 'src/v2/hooks/useAuthController';
import AppContext, {LOGIN_DATA} from 'urpay/utils/AppContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useConfirmPasscodeController = () => {
  const {t, i18n} = useTranslation();
  const loginMobile = useSelector(getMobile);
  const loginPoiNumber = useSelector(getPoiNumber);
  const userConsumerId = useSelector(getUserConsumerId);
  const loginPasscode = useSelector(getLoginPasscode);
  const dispatch = useDispatch();
  const multiStepFlow = useMultiStepFlow(ForgetPasswordContext);
  const navigation = useNavigation();
  const {navigationAction} = useAuthController();

  // Local state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toLogin = useCallback(
    async (passcode: string) => {
      const {poiNum, mobile} = AppContext.get(LOGIN_DATA, true) || {};
      try {
        const registerDeviceResponse =
          await API.API_Calls.Authentication.consumerRegisterDevice({
            mobile: mobile || loginMobile,
            poiNum: poiNum || loginPoiNumber,
            passcode: passcode,
          });

        if (registerDeviceResponse.withError === true) {
          dispatch(
            SetToast(
              API.getErrorMessage(registerDeviceResponse.errorCode),
              'danger'
            )
          );
          return;
        }

        // Store device id and refresh device id in async storage
        await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
          deviceToken: registerDeviceResponse.body.deviceToken,
          refreshDeviceToken: registerDeviceResponse.body.refreshDeviceToken,
        });

        // Set device ID in the header
        API.setHeaderData({
          deviceToken: registerDeviceResponse.body.deviceToken,
        });

        const response = await Util.SharedProcess.softLogin({
          passcode: passcode,
          lang: i18n.language,
        });

        dispatch(
          SetLoginProcessDataAction({
            deviceId: registerDeviceResponse.body.deviceToken,
            passcode: passcode,
          })
        );

        // Check bio metric
        const isBioSupported = await Util.Functions.IsDeviceSupportBio();
        const isBioEnabled = await AsyncStorage.getItem(
          Util.Constants.ASYNC_STORAGE_KEYS.BIO
        );

        if (isBioSupported && isBioEnabled === 'true') {
          let consumerId = userConsumerId;
          if (!consumerId) {
            consumerId = `${AppContext.get(
              Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID,
              true
            )}`;
          }
          if (consumerId) {
            await Util.Functions.EnabledBio(consumerId, passcode);
          }
        }

        await navigationAction();
      } catch (e: any) {
        handleError(e, dispatch, navigation);
        throw e;
      }
    },
    [
      dispatch,
      loginMobile,
      loginPoiNumber,
      userConsumerId,
      i18n.language,
      navigationAction,
      navigation,
    ]
  );

  const onSubmit = useCallback(
    async (passcode: string) => {
      try {
        setSubmitting(true);
        setError(null);

        // Validate passcode if match the original passcode
        if (passcode !== loginPasscode) {
          setError(t('authentication.messages.22'));
          dispatch(SetToast(t('authentication.messages.22'), 'warning'));
          return;
        }

        const response =
          await API.API_Calls.Authentication.changeConsumerPasscode({
            action: 'reset',
            newPasscode: passcode as any,
            userName: '', // This should be provided from context
          });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(SetToast(t('authentication.messages.25'), 'success'));
        await toLogin(passcode);

        // Success - call onSuccess and reset flow
        multiStepFlow?.states?.onSuccess?.();
        multiStepFlow?.goToScreen(ForgetPasswordScreens.OTP);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [dispatch, t, loginPasscode, multiStepFlow, toLogin]
  );

  const onCancel = useCallback(() => {
    multiStepFlow?.states?.onSuccess?.();
  }, [multiStepFlow]);

  const onBack = useCallback(() => {
    multiStepFlow?.goToScreen(ForgetPasswordScreens.PASSCODE);
  }, [multiStepFlow]);

  return {
    onSubmit,
    onCancel,
    onBack,
    submitting,
    error,
  };
};
