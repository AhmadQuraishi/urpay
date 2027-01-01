// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useEffect} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import OTP from '../../../../components/OTPV2';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {HeaderWithSteps} from '../../../../components/HeaderWithSteps';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {SendMoneyToLocalBeneficiary} from '../SendMoneyToLocalBeneficiary.types';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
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
  const [date, setDate] = React.useState('');
  const otpRef = React.useRef<string>('');
  const [submitting, setSubmitting] = React.useState(false);
  const customerMobile = loginMobile;
  const lastFourDigit = customerMobile.substr(customerMobile.length - 4);
  const multiStepContext: SendMoneyToLocalBeneficiary =
    useContext(MultiStepFlowContext);

  const resendOTPHandler = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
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
    const dateFormat = new Date()
      .toISOString()
      .split('T')
      .join(' ')
      .substring(0, 19);
    setDate(dateFormat);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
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
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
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
      await createNewBeneficiary();
    } catch (e) {
      console.error('validateOTP', e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setSubmitting(false);
      return Promise.reject();
    }
  };

  const createNewBeneficiary = async () => {
    try {
      const response = await API.API_Calls.Beneficiaries.createBeneficiary({
        beneficiary: {
          bankId: multiStepContext.state.selectedContact.bankId,
          iban: multiStepContext.state.selectedContact.iban?.toUpperCase(),
          accountHolderName:
            multiStepContext.state.selectedContact.accountHolderName,
          nickName: multiStepContext.state.selectedContact.nickName,
          relationship:
            multiStepContext.state.selectedContact.relationship || '003',
          otherRelationship:
            multiStepContext.state.selectedContact.otherRelationship ??
            undefined,
          isLocal: true,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      multiStepContext.setState((prev) => ({
        ...prev,
        selectedContact: {
          ...prev.selectedContact,
          beneficiaryId: response.body.id,
        },
        ivrRequestId: response.requestId ?? response.body?.requestId,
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
        activeStep: 3,
      };
    });
  };

  return (
    <View
      {...getTestId('View.9498433c-1e32-4f13-8e7c-9d46e03a5cbf')}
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
        {...getTestId('HeaderWithSteps.b8bee75e-0755-4c7b-92e6-367a7c17a0ef')}
        title={t('VerificationCode.Desktop.Title')}
        subTitle={
          t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigit
        }
        containerStyle={{alignItems: 'center'}}
        subTitleAlignment={'center'}
      />
      <OTP
        {...getTestId('OTP.ba38fbd9-7553-4bdb-b28f-4d853e4e29ce')}
        setForceResend={setForceResend}
        forceResend={forceResend}
        resendAction={resendOTPHandler}
        onSubmit={onOTPSubmit}
      />
    </View>
  );
};

export default OTPAuthentication;
