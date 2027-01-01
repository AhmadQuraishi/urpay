// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useEffect} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {AppHeader} from '../../../components/AppHeaderV2';
import OTP from '../../../components/OTPV2';
import {HeaderWithSteps} from '../../../components/HeaderWithSteps';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getMobile, getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

const OTPAuthentication = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const loginMobile = useSelector(getMobile);
  const [forceResend, setForceResend] = React.useState(false);
  const date = React.useRef('');
  const otpRef = React.useRef<string>('');
  const [submitting, setSubmitting] = React.useState(false);
  const customerMobile = loginMobile;
  const lastFourDigit = customerMobile.substr(customerMobile.length - 4);
  const multiStepContext = useContext(MultiStepFlowContext);

  const resendOTPHandler = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose:
          Util.Constants.OTP_GENERATION_PURPOSE.LOCAL_BENEFICIARY_TRANSFER,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const generateOTP = async () => {
    date.current = new Date()
      .toISOString()
      .split('T')
      .join(' ')
      .substring(0, 19);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose:
          Util.Constants.OTP_GENERATION_PURPOSE.LOCAL_BENEFICIARY_TRANSFER,
        params: {
          sourceWalletNumber: multiStepContext.state.sourceWalletNumber,
          targetAdhocBeneficiaryIBAN:
            multiStepContext.state.selectedContact.iban,
          AMOUNT: parseFloat(multiStepContext.state.txnAmt).toString(),
          DATE_TIME: date.current,
        },
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.OTPReference;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setSubmitting(false);
  };

  useEffect(() => {
    generateOTP().then();
  }, []);

  const onOTPSubmit = async (otp) => {
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose:
          Util.Constants.OTP_GENERATION_PURPOSE.LOCAL_BENEFICIARY_TRANSFER,
        params: {
          sourceWalletNumber: multiStepContext.state.sourceWalletNumber,
          targetAdhocBeneficiaryIBAN:
            multiStepContext.state.selectedContact.iban,
          AMOUNT: parseFloat(multiStepContext.state.txnAmt).toString(),
          DATE_TIME: date.current,
        },
      });
      if (response.withError === true) {
        if (response.errorCode === 'E430057') {
          setForceResend(true);
          dispatch(SetToast(t('authentication.messages.16'), 'success', false));
        } else {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
          );
        }
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      console.error(e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setSubmitting(false);
      return Promise.reject();
    }
    await walletToBankExecute();
  };

  const walletToBankExecute = async () => {
    try {
      const response = await API.API_Calls.Transfers.walletToBankExecute({
        amount: parseFloat(multiStepContext.state.txnAmt),
        currency: multiStepContext.state.txnCurrency,
        beneficiaryId: multiStepContext.state.selectedContact.beneficiaryId,
        sourceWalletNumber: multiStepContext.state.sourceWalletNumber,
        transactionRequestType:
          Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
        transactionPurpose: multiStepContext.state.selectedPurpose,
        transactionDescription: multiStepContext.state.additionalNotes,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      multiStepContext.setState((prev) => ({
        ...prev,
        txnId: response.body.txnRef,
        activeStep: prev.activeStep + 1,
      }));
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const prevStep = () => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        activeStep: prev.activeStep - 1,
      };
    });
  };

  return (
    <View
      {...getTestId('View.330d68e5-8c22-45f4-bd2d-5c5a410d297a')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        height: '100%',
      }}>
      <AppHeader
        statusBarStyle={'light-content'}
        headerText={t('VerificationCode.Header')}
        leftIcon={{icon: 'ArrowLeft', action: prevStep}}
      />
      <HeaderWithSteps
        {...getTestId('HeaderWithSteps.e92be642-0e89-44f4-b6e3-2cb8451636a8')}
        title={t('VerificationCode.Desktop.Title')}
        subTitle={
          t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigit
        }
        containerStyle={{alignItems: 'center'}}
        subTitleAlignment={'center'}
      />
      <OTP
        {...getTestId('OTP.a35cfe26-d8b5-4460-85c5-a19977fe3119')}
        setForceResend={setForceResend}
        forceResend={forceResend}
        resendAction={resendOTPHandler}
        onSubmit={onOTPSubmit}
      />
    </View>
  );
};

export default OTPAuthentication;
