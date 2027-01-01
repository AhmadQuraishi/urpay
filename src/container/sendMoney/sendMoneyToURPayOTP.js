// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import OTP from '../../components/OTP';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';

import type {SendMoneyToURPayContextType} from './sendMoneyToURPayProcess';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';

type Props = {};
export const SendMoneyToURPayOTP = (props: Props) => {
  const {t} = useTranslation();
  const multiStepContext: SendMoneyToURPayContextType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);

  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);

  const submitOTP = async (otp: string) => {
    setIsSubmitting(true);
    // verify otp
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: multiStepContext.flowDetails.otpRef,
        mobileNumber: userMobile,
        purpose:
          multiStepContext.flowDetails.isURPay === false
            ? Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT
            : Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        params: {
          // ...params,
          sourceWalletNumber: userWallets[0].id,
          targetMobileNumber: multiStepContext.flowDetails.mobile,
          Amount: multiStepContext.flowDetails.amount.toString(), // OR AMOUNT
        },
      });
      if (response.withError === true) {
        // if (response.errorCode === 'E430057') {
        //   setForceResend(true);
        //   dispatch(SetToast(t('authentication.messages.16'), 'success'));
        // } else {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        // }
        setIsSubmitting(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      // console.error(e)
      // if (e.errorCode === 'E430057') {
      //   setForceResend(true);
      //   dispatch(SetToast(t('authentication.messages.16'), 'success'));
      // } else {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      // }
      setIsSubmitting(false);
      return Promise.reject();
    }
    //onsuccess execute transaction
    let response;
    try {
      if (multiStepContext.flowDetails.isURPay === false) {
        response = await API.API_Calls.Transfers.moneyGift({
          amount: parseFloat(multiStepContext.flowDetails.amount),
          currency: 'SAR',
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
          targetMobileNumber: multiStepContext.flowDetails.mobile,
          sourceWalletNumber: userWallets[0].id,
        });
      } else {
        response = await API.API_Calls.Transfers.walletToMobileExecution({
          amt: parseFloat(multiStepContext.flowDetails.amount),
          currency: Util.Constants.CURRENCY,
          paymentDescription: multiStepContext.flowDetails.note,
          paymentPurposeCode: multiStepContext.flowDetails.reasonCode,
          paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
          sourceWalletNum: userWallets[0].id,
          targetMobileNum: multiStepContext.flowDetails.mobile,
        });
      }
      if (response.withError === true) {
        if (response.errorCode === 'E430191') {
          multiStepContext.setActiveStep(5);
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setIsSubmitting(false);
          return;
        }
      } else {
        try {
          await Util.SharedProcess.GetWalletDetails(userWallets[0].id);
        } catch (e) {}
        multiStepContext.setFlowDetails({
          txnId: multiStepContext.flowDetails.isURPay
            ? response.body.transactionId
            : response.body.transactionReferenceId,
        });
        multiStepContext.setActiveStep(6);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setIsSubmitting(false);
  };
  const resendOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose:
          multiStepContext.flowDetails.isURPay === false
            ? Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT
            : Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        otpRef: props.otpRef.current,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      props.otpRef.current = response.body.reference;
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  return (
    <View
      {...getTestId('View.bd660cd0-504f-4944-999e-cdfdf9ebc7d3')}
      style={{height: '100%'}}>
      <OTP
        {...getTestId('OTP.63ce15a2-dde1-4814-9573-544dc01ef6c5')}
        autoFocus={true}
        submitting={isSubmitting}
        onSubmit={submitOTP}
        resendAction={resendOTP}
        forceResend={forceResend}
        setForceResend={setForceResend}
        close={() => {}}
        isPage={false}
      />
    </View>
  );
};
