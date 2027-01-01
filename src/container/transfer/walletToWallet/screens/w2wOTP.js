
import getTestId from 'urpay/utils/getTestId';
import {AppHeader} from '../../../../components/AppHeaderV2';
import OTP from '../../../../components/OTPV2';
import {View} from 'react-native';
import React, {useContext} from 'react';
import {useTranslation} from 'react-i18next';
import {HeaderWithSteps} from '../../../../components/HeaderWithSteps';
import type {WalletToWalletMultiStepType} from '../WalletToWallet.types';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import type {ReducerTypes} from 'urpay/redux/types';
import {useDispatch, useSelector} from 'react-redux';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getMobile,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';

export const W2WOTP = () => {

  const {AppStylesV2} = useTheme()
  const {t} = useTranslation();
  const multiStepContext: WalletToWalletMultiStepType =
    useContext(MultiStepFlowContext);
  const dispatch = useDispatch();

  const userMobile = useSelector(getUserMobile);
  const loginMobile = useSelector(getMobile);
  const userWallets = useSelector(getUserWallets);

  const [forceResend, setForceResend] = React.useState(false);
  const lastFourDigit = loginMobile.substr(loginMobile.length - 4);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const resendOTPHandler = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: !multiStepContext.selectedContact.isURPay
          ? Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT
          : Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        otpRef: multiStepContext.state.otpRef,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      multiStepContext.mergeState({otpRef: response.body.reference});
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onOTPSubmit = async (otp) => {
    setIsSubmitting(true);
    // verify otp
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: multiStepContext.state.otpRef,
        mobileNumber: userMobile,
        purpose: multiStepContext.selectedContact.isURPay
          ? Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET
          : Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT,
        params: {
          // ...params,
          sourceWalletNumber: userWallets?.[0].id,
          targetMobileNumber: multiStepContext.selectedContact.mobile,
          Amount: multiStepContext.state.amount.toString(), // OR AMOUNT
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setIsSubmitting(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setIsSubmitting(false);
      return Promise.reject();
    }
    //onsuccess execute transaction
    let response;
    try {
      if (!multiStepContext.selectedContact.isURPay) {
        response = await API.API_Calls.Transfers.moneyGift({
          amount: parseFloat(multiStepContext.state.amount),
          currency: 'SAR',
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
          targetMobileNumber: multiStepContext.selectedContact.mobile,
          sourceWalletNumber: userWallets?.[0].id,
        });
      } else {
        response = await API.API_Calls.Transfers.walletToMobileExecution({
          amt: parseFloat(multiStepContext.state.amount),
          currency: Util.Constants.CURRENCY,
          paymentDescription: multiStepContext.state.additionalNotes,
          paymentPurposeCode: multiStepContext.state.purpose,
          paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
          sourceWalletNum: userWallets?.[0].id,
          targetMobileNum: multiStepContext.selectedContact.mobile,
        });
      }

      multiStepContext.mergeState({requestId: response?.requestId});

      if (response.withError === true) {
        if (response.errorCode === 'E430191') {
          multiStepContext.setState((prev) => ({...prev, activeStep: 7}));
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } else {
        try {
          await Util.SharedProcess.GetWalletDetails(userWallets?.[0].id);
        } catch (e) {}
        multiStepContext.mergeState({
          txnId: multiStepContext.selectedContact.isURPay
            ? response.body.transactionId
            : response.body.transactionReferenceId,
          activeStep: 8,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View

{...getTestId('View.b9588ae9-c7fb-4a84-9a53-40b2472e0bf0')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        height: '100%',
      }}>
      <AppHeader
        statusBarStyle={'light-content'}
        headerText={t('VerificationCode.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            action: multiStepContext.cross,
          },
        ]}
      />
      <HeaderWithSteps

{...getTestId('HeaderWithSteps.4b17409d-590b-4b7e-81cb-f176bf106911')}
        title={t('VerificationCode.Desktop.Title')}
        subTitle={
          t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigit
        }
        containerStyle={{alignItems: 'center'}}
        subTitleAlignment={'center'}
      />
      <OTP

{...getTestId('OTP.cb32f40b-de1a-4f12-a0c7-3ecd89752d76')}
        autoFocus={true}
        submitting={isSubmitting}
        close={() => {}}
        isPage={false}
        setForceResend={setForceResend}
        forceResend={forceResend}
        resendAction={resendOTPHandler}
        onSubmit={onOTPSubmit}
      />
    </View>
  );
};
