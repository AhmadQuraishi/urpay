// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useEffect} from 'react';
import {View} from 'react-native';
import TextV2 from '../../components/TextV2';
import {AppHeader} from '../../components/AppHeaderV2';
import OTPV2 from '../../components/OTPV2';

import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {Loader} from '../../components/Loader';
import {Util} from 'urpay/utils';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

function JoodOtp() {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const wallets = useSelector(getUserWallets);
  const mobile = useSelector(getUserMobile);

  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();

  const [loader, setLoader] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);
  const [otpSubmitting, setOtpSubmitting] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  const getPhoneNumber = () => {
    return ' 05XXXX' + mobile.substring(9);
  };
  const onOTPConfirm = async (otp) => {
    try {
      setOtpSubmitting(true);
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: multiStepContext.otpRef.current,
        mobileNumber: mobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.DONATIONS,
        params: {
          AMOUNT: parseFloat(multiStepContext.feeData.amount).toString(),
          DATE_TIME: multiStepContext.dateTime,
        },
      });

      setOtpSubmitting(false);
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
      multiStepContext.setActiveStep(3);
      setSubmitting(true);

      const response2 = await API.API_Calls.Donations.JoodFundTransferExecute({
        amount: {
          currency: 'SAR',
          value: parseFloat(multiStepContext.feeData.amount),
        },
        sourceWalletNumber: wallets[0].id,
        charityId: multiStepContext.charityId,
        donationType: multiStepContext.donationType,
      });

      // if stetment to dedect f its service number or mobile number
      //if the nubmer come with country code

      if (response2.withError === true) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response2.errorCode), 'danger'));
        return;
      } else {
        multiStepContext.setActiveStep(3);
        setSubmitting(false);
      }
    } catch (e) {
      setSubmitting(false);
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
  };

  const resendOTP = async () => {
    try {
      setOtpSubmitting(true);
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: mobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.DONATIONS,
        otpRef: multiStepContext.otpRef.current,
        params: {
          AMOUNT: parseFloat(multiStepContext.feeData.amount).toString(),
          DATE_TIME: multiStepContext.dateTime,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      dispatch(SetToast('OTP has been resent successfully', 'success'));
      setOtpSubmitting(false);
    } catch (e) {
      setOtpSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <>
      <AppHeader
        headerText={t('VerificationCode.Header')}
        bgColor={AppStylesV2.background_default}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => multiStepContext.onBack(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => multiStepContext.onBack(),
          },
        ]}
      />
      <View
        {...getTestId('View.b87f72cb-1930-4118-bd15-1e1b41333882')}
        style={{
          height: '100%',
          width: '100%',
          backgroundColor: AppStylesV2.background_default,
          padding: AppStylesV2.page_padding,
        }}>
        <View
          {...getTestId('View.24a23ec1-a010-4ff6-8874-6f6a60b9bb57')}
          style={{
            height: 120,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <TextV2
            {...getTestId('TextV2.555b390a-fed8-4859-8d15-a7a9ed41850d')}
            size={18}
            align={'center'}>
            {t('VerificationCode.Header')}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.4282668c-49d5-4299-950b-59dfec1b9e26')}
            size={14}
            weight={'light'}
            align={'center'}
            color={AppStylesV2.content_paragraph}>
            {t('VerificationCode.Description1') + getPhoneNumber()}
          </TextV2>
        </View>
        <OTPV2
          {...getTestId('OTPV2.d48f5a92-9b21-4d8a-8caa-9ddac20566ff')}
          submitting={otpSubmitting}
          onSubmit={onOTPConfirm}
          autoFocus={true}
          resendAction={resendOTP}
          setForceResend={setForceResend}
          forceResend={forceResend}
        />
      </View>
      <Loader
        {...getTestId('Loader.2d82685e-1e53-409e-bd89-30ab7d07b42d')}
        visible={loader}
      />
    </>
  );
}

export default JoodOtp;
