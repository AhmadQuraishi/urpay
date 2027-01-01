// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import _ from 'lodash';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import OTP from '../../components/OTP';
import Text from '../../components/Text';
import {Loader} from '../../components/Loader';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToInternationalBeneficiaryProcessOTP = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();

  const {t} = useTranslation();

  const userMobile = useSelector(getUserMobile);

  const [forceResend, setForceResend] = React.useState(false);
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const otpRef = React.useRef<string>('');
  const [loading, setLoading] = React.useState(false);
  const [date, setDate] = React.useState(null);

  React.useEffect(() => {
    onConfirm().then();
  }, []);

  const getPhoneNumber = () => {
    return ' 05XXXX' + userMobile.substring(9);
  };
  const setForceResendState = (forceResend) => {
    setForceResend(forceResend);
  };

  const executeMoneyGramTransfer = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.MoneyGram.executeMoneyGramTransfer(
        multiStepContext.values.validateResponse?.moneyGramBodyDetails
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }
      multiStepContext.setFormValues({
        resultData: {
          ...multiStepContext.values.resultData,
          referenceNumber: response.body.referenceNumber,
          transactionReferenceId: response.body.transactionReferenceId,
          estimatedDeliveryDate: response.body.expectedDateOfDelivery,
        },
      });
      multiStepContext.setActiveStep(5);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  // TODO check this
  const executeH2HTransfer = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.TahweelAlrajhi.executeH2HTransfer(
        multiStepContext.values.validateResponse
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        if (response.errorCode === 'E700066') {
          multiStepContext.setActiveStep(1);
        }
        return;
      }
      multiStepContext.setFormValues({
        resultData: {
          ...multiStepContext.values.resultData,
          referenceNumber: response.body.referenceNumber,
          estimatedDeliveryDate: response.body.expectedDateOfDelivery,
        },
      });
      multiStepContext.setActiveStep(5);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      if (e.errorCode === 'E700066') {
        multiStepContext.setActiveStep(1);
      }
    }
    setLoading(false);
  };

  const onConfirm = async () => {
    setLoading(true);
    let dateFormat = moment(new Date())
      .format('YYYY-MM-DD hh:mm:ss')
      .toString();
    setDate(dateFormat);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: multiStepContext.values.OTP_Details.purpose,
        params: {
          ...multiStepContext.values.OTP_Details.params,
          DATE_TIME: dateFormat,
        },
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
        purpose: multiStepContext.values.OTP_Details.purpose,
        params: {
          ...multiStepContext.values.OTP_Details.params,
          DATE_TIME: date,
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
        setLoading(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      console.error('validateOTP', e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setLoading(false);
      return Promise.reject();
    }
    if (multiStepContext.values.transferOption === 'MoneyGram') {
      await executeMoneyGramTransfer();
    } else {
      await executeH2HTransfer();
    }
  };

  const resendAction = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        // TODO check this
        purpose: multiStepContext.values.OTP_Details.purpose,
        params: {
          ...multiStepContext.values.OTP_Details.params,
          DATE_TIME: date,
        },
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
      <View {...getTestId('View.4b05c53d-9075-46ea-b134-3fa24009ac39')}>
        <View
          {...getTestId('View.9e50fd96-6b08-44b9-b221-2e5c6c6684e1')}
          style={{justifyContent: 'center', alignItems: 'center'}}>
          <Text
            {...getTestId('Text.eadb0348-41b6-4de4-8682-04073657e305')}
            size={20}
            weight={'bold'}>
            {t('authentication.verificationCode')}
          </Text>
          <View
            {...getTestId('View.b644142d-7cbc-4e23-a6d2-12219d97d740')}
            style={{marginHorizontal: 20}}>
            <Text
              {...getTestId('Text.d7182525-3ea2-447b-af3b-da0a61a18e43')}
              size={10}
              color={AppStylesV2.content_paragraph}
              style={{textAlign: 'center'}}>
              {t('authentication.messages.3')}
              {getPhoneNumber()}
            </Text>
          </View>
        </View>
        <OTP
          {...getTestId('OTP.9db569b8-7651-4797-826d-fb9e57dea0a7')}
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
        {...getTestId('Loader.a86e68b4-4dce-4860-8286-289a447b3806')}
        visible={loading}
      />
    </>
  );
};
