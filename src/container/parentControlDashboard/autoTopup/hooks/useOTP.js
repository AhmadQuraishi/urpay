import * as React from 'react';
import {useState} from 'react';
import moment from 'moment/moment';
import API from '../../../../api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';

import {useDispatch, useSelector} from 'react-redux';
import {getUserMobile} from 'urpay/redux/redux.selectors';

export const useOTP = (props) => {
  const userMobile = useSelector(getUserMobile);

  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [otpRef, setOTPRef] = useState(null);

  const generateOTP = async (amount, date) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_AUTO_TOPUP,
        params: {
          AMOUNT: amount,
          DATE_TIME: date,
        },
      });
      if (response.withError === true) {
        throw response;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      setOTPRef(response.body.OTPReference);
      return response.body.OTPReference;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const resendOTP = async (amount, date) => {
    setLoading(true);
    try {
      const dateTimeRef = moment(new Date())
        .locale('en')
        .format('YYYY-MM-DD hh:mm:ss')
        .toString();
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_AUTO_TOPUP,
        params: {
          AMOUNT: amount,
          DATE_TIME: date,
        },
      });
      if (response.withError === true) {
        throw response;
      }
      setOTPRef(response.body.OTPReference);
      API.setHeaderData({otpToken: response.body.OTPToken});

      return response.body.OTPReference;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const validateOTP = async (otp: string, amount, date) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_AUTO_TOPUP,
        params: {
          AMOUNT: amount,
          DATE_TIME: date,
        },
      });
      if (response.withError === true) {
        throw response;
      }

      API.setHeaderData({otpToken: response.body.otpToken});

      return true;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    generateOTP,
    resendOTP,
    validateOTP,
  };
};
