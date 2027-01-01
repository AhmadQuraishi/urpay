// @flow
import * as React from 'react';
import {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment/moment';

import API from 'src/api';
import {Loader} from 'src/components/Loader';
import OTP from 'src/components/OTPV2';
import Screen from 'src/features/sadad/components/screen';
import {SetToast} from 'src/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'src/redux/redux.selectors';
import {Util} from 'src/util';
import getTestId from 'src/util/getTestId';

type Props = {
  onExecute: () => Promise<any>,
  purpose: string,
  executing?: boolean,
  totalAmount?: number | string,
  params?: Object,
};

const OTPHandler = (props: Props): React.Node => {
  const [submittingOTP, setSubmittingOTP] = useState(false);
  const [generatingOTP, setGeneratingOTP] = useState(false);
  const [forceResend, setForceResend] = React.useState(false);

  const {onExecute, purpose, totalAmount, executing = false} = props;

  const otpRef = useRef();
  const dateRef = React.useRef(
    moment(new Date()).locale('en').format('YYYY-MM-DD hh:mm:ss').toString()
  );

  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);

  const params = totalAmount
    ? {
        sourceWalletNumber: userWallets[0].id,
        AMOUNT: Util.Functions.MoneyFormat(totalAmount).toString(),
        DATE_TIME: dateRef.current,
      }
    : props.params;

  useEffect(() => {
    onGenerateOTP();
  }, []);

  const onGenerateOTP = async () => {
    try {
      setGeneratingOTP(true);
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose,
        params,
      });
      if (response.withError === true) {
        throw response;
      }
      otpRef.current = response.body.OTPReference;
      API.setHeaderData({otpToken: response.body.OTPToken});
    } catch (e) {
      console.error({onGenerateOTPError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setGeneratingOTP(false);
    }
  };

  const onResendOTP = async () => {
    try {
      setGeneratingOTP(true);
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose,
        otpRef: otpRef.current,
        params,
      });
      if (response.withError === true) {
        throw response;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.reference;
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setGeneratingOTP(false);
    }
  };

  const onSubmitOTP = async (otp: string) => {
    setSubmittingOTP(true);
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose,
        params,
      });
      if (response.withError === true) {
        throw response;
      }
      API.setHeaderData({otpToken: response.body.otpToken});
      await onExecute();
      setSubmittingOTP(false);
    } catch (e) {
      console.error('validateOTP', e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setSubmittingOTP(false);
      return Promise.reject();
    }
  };

  return (
    <Screen
      {...getTestId('Screen.5f75d47a-e7a7-4e15-a8e6-50b6887828ec')}
      withHeaderRightIcon={props.withHeaderRightIcon!=null?props.withHeaderRightIcon:true}
      loading={generatingOTP}
      headerText={t('VerificationCode.Header')}>
      <OTP
        {...getTestId('OTP.3e7e4305-c6a4-4b25-820b-2664e7bf1a0f')}
        setForceResend={setForceResend}
        forceResend={forceResend}
        resendAction={onResendOTP}
        onSubmit={onSubmitOTP}
        title={t('VerificationCode.Header')}
        message={`${t(
          'VerificationCode.Description1'
        )} 05XXXX${userMobile?.substring?.(9)}`}
      />
      <Loader
        {...getTestId('Loader.f7c41a2c-e3c9-4fff-9dbf-ef956a63a064')}
        visible={submittingOTP || executing}
      />
    </Screen>
  );
};

export default OTPHandler;
