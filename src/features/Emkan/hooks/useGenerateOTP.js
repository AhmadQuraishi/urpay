//@flow

import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from '../../../api';

type ReturnType = {
  otpLoading: boolean,
  generateOTP: (nid: string) => Promise<string | boolean>,
};

export const useGenerateOTP = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const generateOTP = useCallback(
    async (nid: string) => {
      try {
        setLoading(true);
        const otp =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.GenerateOTP.generateOTP({
            nid,
          });
        if (otp.withError) {
          dispatch(SetToast(API.getErrorMessage(otp.errorCode), 'danger'));
          return false;
        } else {
          return otp.OTPToken;
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch],
  );

  return {otpLoading: loading, generateOTP};
};
