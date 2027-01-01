// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import OTP from '../../components/OTP';
import Text from '../../components/Text';
import {Loader} from '../../components/Loader';
import type {SendMoneyToInternationalBeneficiaryCreateNewContextType} from './sendMoneyToInternationalBeneficiaryCreateNew';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const SendMoneyToInternationalBeneficiaryCreateNewOTP = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const userMobile = useSelector(getUserMobile);

  const [forceResend, setForceResend] = React.useState(false);
  const multiStepContext: SendMoneyToInternationalBeneficiaryCreateNewContextType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const otpRef = React.useRef<string>('');
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    onConfirm().then();
  }, []);

  const getPhoneNumber = () => {
    return ' 05XXXX' + userMobile.substring(9);
  };
  const setForceResendState = (forceResend) => {
    setForceResend(forceResend);
  };

  const onConfirm = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        multiStepContext.setActiveStep(3);
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.OTPReference;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      multiStepContext.setActiveStep(3);
    }
    setLoading(false);
  };

  const onOTPSubmit = async (otp) => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      setLoading(false);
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
      setLoading(false);
      console.error(e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setLoading(false);
      return Promise.reject();
    }
    await createBeneficiary();
  };

  const createBeneficiary = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.createBeneficiary(
        multiStepContext.values?.dataToSend
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        multiStepContext.setActiveStep(3);
        return;
      }
      multiStepContext.setFormValues({
        beneficiaryId: response.body.id,
        status: response.body.status,
      });
      setLoading(false);
      multiStepContext.setActiveStep(5);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      multiStepContext.setActiveStep(3);
    }
  };

  const resendAction = async () => {
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <View {...getTestId('View.bcb909b8-02e5-4ac7-8c81-8f135c2b7af8')}>
        <View
          {...getTestId('View.ba8a949a-cd6c-4bcc-b3e1-24eec15fb3c4')}
          style={{justifyContent: 'center', alignItems: 'center'}}>
          <Text
            {...getTestId('Text.1b6d9526-c0b9-4b23-97fd-97d1ccec9310')}
            size={20}
            weight={'bold'}>
            {t('authentication.verificationCode')}
          </Text>
          <View
            {...getTestId('View.234aee80-b177-44a2-931e-e592b78283ea')}
            style={{marginHorizontal: 20}}>
            <Text
              {...getTestId('Text.d1a33d33-c364-49aa-b790-4701735cf06f')}
              size={10}
              color={AppStylesV2.content_paragraph}
              style={{textAlign: 'center'}}>
              {t('authentication.messages.3')}
              {getPhoneNumber()}
            </Text>
          </View>
        </View>
        <OTP
          {...getTestId('OTP.e08cd639-5eeb-4540-a950-10cb24c97b5c')}
          autoFocus={true}
          onSubmit={onOTPSubmit}
          resendAction={resendAction}
          forceResend={forceResend}
          setForceResend={setForceResendState}
          close={() => {}}
          isPage={false}
        />
      </View>
      <Loader
        {...getTestId('Loader.92c21f8d-d66c-4085-af6c-6336b06ac8bd')}
        visible={loading}
      />
    </>
  );
};
