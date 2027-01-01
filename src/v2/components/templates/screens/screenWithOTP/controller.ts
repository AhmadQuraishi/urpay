import { useNavigation, useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { getMobile, getUserMobile } from 'urpay/redux/redux.selectors';
import API from 'src/api';
import { t } from 'i18next';
import {
  GenerateOTPReqType,
  ResendOTPReqType,
  ValidateOTPReqType,
} from 'src/api/authentication.types';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import AppContext from 'urpay/utils/AppContext';
import delay from 'lodash/delay';
import { usePreloadAd } from 'src/v2/features/advertisements/hooks/useAdController';
import { useJourneyName } from 'src/v2/hooks/useJourneyName';

export interface IUseScreenWithOTPControllerProps {
  data: { purpose: string; params?: string[];[key: string]: any };
  onCompleteOTP: (body: any, additionalData?: { otp: string; otpRef: string }) => void;
  onGenerateOTP?: (body: any) => void;
  onResendOTP?: (body: any) => void;
  headerProps?: IScreenHeaderProps;
  mobile?: string; // Optional: if passed, this mobile will be used instead of the stored ones
  autoGenerate?: boolean;
}

interface IUseScreenWithOTPControllerReturn {
  resendOTP: () => void;
  validateOTP: (otp: string) => void;
  loading: boolean;
  lastFourDigit: string;
  headerProps?: IScreenHeaderProps;
  resetFields: boolean;
}

const useScreenWithOTPController = (
  props: IUseScreenWithOTPControllerProps
): IUseScreenWithOTPControllerReturn => {
  const { params } = useRoute();
  const { data, onCompleteOTP, onGenerateOTP, onResendOTP, headerProps, mobile, autoGenerate = true } =
    props.data ? props : (params as IUseScreenWithOTPControllerProps);
  const journeyName = useJourneyName();
  usePreloadAd(journeyName);
  const [loading, setLoading] = useState(false);
  const [otpRef, setOtpRef] = useState('');
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const loginMobile = useSelector(getMobile);
  const navigation = useNavigation();
  // Use passed mobile first, then fall back to stored mobiles
  const mobileNumber = mobile || userMobile || loginMobile || data.mobile || '';
  const lastFourDigit = mobileNumber.substr(mobileNumber.length - 4);

  const [resetFields, setResetFields] = useState(false);

  useEffect(() => {
    if (autoGenerate) {
      generateOTP();
    }
  }, []);

  const resetPasscodeFields = useCallback(() => {
    setResetFields(true);
    delay(() => setResetFields(false), 250);
  }, []);

  const generateOTP = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber,
        ...data,
      } as GenerateOTPReqType);
      if (response.withError === true) {
        throw response;
      }
      setOtpRef(response.body.OTPReference);
      API.setHeaderData({ otpToken: response.body.OTPToken });
      onGenerateOTP?.(response.body);
    } catch (e: any) {
      console.error({ onGenerateOTPError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  }, [userMobile, data]);

  const resendOTP = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber,
        otpRef: otpRef,
        ...data,
      } as ResendOTPReqType);
      if (response.withError === true) {
        throw response;
      }
      API.setHeaderData({ otpToken: response.body.OTPToken });
      setOtpRef(response.body.reference);
      onResendOTP?.(response.body);
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
      // Resend button steals focus from the hidden OTP input; restore it so typing works again.
      resetPasscodeFields();
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [userMobile, otpRef, data, resetPasscodeFields]);

  const validateOTP = useCallback(
    async (otp: string) => {
      // Prevent double submission
      if (loading) {
        console.warn(
          '⚠️ OTP validation already in progress, skipping duplicate call'
        );
        return;
      }

      setLoading(true);
      try {
        if (!autoGenerate) {
          await onCompleteOTP?.(undefined, { otp, otpRef });
          return;
        }
        const response = await API.API_Calls.Authentication.validateOTP({
          otp: otp,
          otpRef: otpRef,
          mobileNumber,
          ...data,
        } as ValidateOTPReqType);
        if (response.withError === true) {
          throw response;
        }
        API.setHeaderData({ otpToken: response.body.otpToken });
        AppContext.put('otpReqId', response.header?.requestId);
        await onCompleteOTP?.(response.body);
      } catch (e: any) {
        console.error('validateOTP', e);
        if (e.errorCode === 'E430057') {
          dispatch(SetToast(t('authentication.messages.16'), 'success'));
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
        resetPasscodeFields();
      } finally {
        setLoading(false);
      }
    },
    [onCompleteOTP, otpRef, userMobile, data, loading, autoGenerate]
  );
  return {
    resendOTP,
    validateOTP,
    loading,
    lastFourDigit,
    headerProps,
    resetFields,
  };
};

export default useScreenWithOTPController;
