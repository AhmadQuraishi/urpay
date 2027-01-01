import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';
import {ForgetPasswordContext} from '../../context';
import {ForgetPasswordScreens} from '../../types';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetLoginProcessDataAction, SetToast} from 'urpay/redux/redux.actions';
import {
  getMobile,
  getOtpRef,
  getPoiNumber,
  getRequiredFields,
} from 'src/redux/redux.selectors';
import AppContext, {LOGIN_DATA} from 'urpay/utils/AppContext';

export const useOTPController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const multiStepFlow = useMultiStepFlow(ForgetPasswordContext);

  // Redux selectors
  const loginMobile = useSelector(getMobile);
  const otpRef = useSelector(getOtpRef);
  const requiredFields = useSelector(getRequiredFields);
  const loginPoiNumber = useSelector(getPoiNumber);
  // Local state
  const [submitting, setSubmitting] = useState(false);

  const getLastDigits = (mobile?: string | null): string => {
    if (!mobile || typeof mobile !== 'string') {
      return '';
    }
    const sanitized = mobile.replace(/\D/g, '');
    if (sanitized.length < 4) {
      return '';
    }
    return sanitized.slice(-4);
  };

  const onSubmit = useCallback(
    async (otp: string) => {
      const {poiNum, mobile} = AppContext.get(LOGIN_DATA, true) || {};
      try {
        setSubmitting(true);
        const response = await API.API_Calls.Authentication.validateOTP({
          purpose:
            Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
          mobileNumber: mobile || loginMobile,
          otp: otp,
          otpRef: otpRef,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        API.setHeaderData({otpToken: response.body.otpToken});
        dispatch(SetLoginProcessDataAction({otp: otp}));

        if (requiredFields?.length) {
          multiStepFlow?.goToScreen(ForgetPasswordScreens.QUESTION);
          return;
        }

        const result =
          await API.API_Calls.Authentication.passwordResetAuthorization({
            mobileNumber: mobile || loginMobile,
            poiNumber: poiNum || loginPoiNumber,
            validationFields: {},
          });

        if (result.withError === true) {
          dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
          return;
        } else if (result.body.status === 'Denied') {
          dispatch(SetToast(t('API ERROR'), 'warning'));
          return;
        }

        API.setHeaderData({otpToken: result.body.OTPToken});
        multiStepFlow?.goToScreen(ForgetPasswordScreens.PASSCODE);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [
      dispatch,
      loginMobile,
      otpRef,
      requiredFields,
      loginPoiNumber,
      t,
      multiStepFlow,
    ]
  );

  const onResend = useCallback(async () => {
    const {mobile} = AppContext.get(LOGIN_DATA, true) || {};
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: mobile || loginMobile,
        otpRef: otpRef,
        params: [],
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [dispatch, otpRef, loginMobile, t]);

  const onCancel = useCallback(() => {
    dispatch(SetLoginProcessDataAction({}));
    multiStepFlow?.states?.onCancel?.();
  }, [dispatch, multiStepFlow]);

  return {
    onSubmit,
    onResend,
    onCancel,
    submitting,
    getLastDigits,
  };
};
