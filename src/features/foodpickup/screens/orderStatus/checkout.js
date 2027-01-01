// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {Util} from 'urpay/utils';

import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import OTP from 'src/components/OTP';
import {useCallback, useState} from 'react';
import ModalHeader from 'src/components/modalHeader';
import {useRoute} from '@react-navigation/native';
import {Loader} from 'src/components/Loader';
import OTPV2 from 'src/components/OTPV2';
import {AppHeader} from 'src/components/AppHeaderV2';
import {AppStylesV2} from 'src/AppV2.style';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';

export const NGOCheckOut = (props) => {
  const dispatch = useDispatch();
  const [loading, setLoader] = React.useState(false);
  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);
  const customerMobile = userMobile;
  const lastFourDigit = customerMobile.substr(customerMobile.length - 4);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);
  let otpReference = useRoute().params?.otpReference;
  const order = useRoute().params?.order;
  const route = useRoute();

  const onOTPSubmit = useCallback(
    async (otp) => {
      setLoader(true);
      try {
        setIsSubmitting(true);
        const response = await API.API_Calls.NGO.confirmPaymentNGO({
          orderId: order.id,
          otp: otp,
          sourceWalletNumber: userWallets[0].id,
          orderCurrency: 'SAR',
          merchantBrandNameAr: order.merchantNameAr,
          merchantBrandNameEn: order.merchantName,
          otpReference: otpReference,
        });
        if (response.withError === true) {
          setIsSubmitting(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return Promise.reject();
        }
        if (response.withError === true) {
          if (response.errorCode === 'E430057') {
            setForceResend(true);
            dispatch(SetToast(t('authentication.messages.16'), 'success'));
          } else {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            return Promise.reject();
          }
          setIsSubmitting(false);
        } else {
          navigation.goBack();
          route?.params?.handleNewOrderStatus();

          await Util.SharedProcess.GetWalletDetails(userWallets[0].id);
          setIsSubmitting(false);
        }
      } catch (e) {
        setLoader(false);
        console.error('Error: ', e);
        if (e.errorCode === 'E430057') {
          setForceResend(true);
          dispatch(SetToast(t('authentication.messages.16'), 'success'));
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
        setIsSubmitting(false);
        return Promise.reject();
      }
      setIsSubmitting(false);
      return Promise.resolve();
    },
    [otpReference]
  );
  const resendOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.FOOD_PICKUP,
        otpRef: otpReference,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return Promise.resolve();
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpReference = response.body.reference;
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
      return Promise.resolve();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return Promise.reject();
    }
  };
  const closeModel = () => {
    navigation.goBack();
  };

  const setForceResendState = (forceResend) => {
    setForceResend(forceResend);
  };
  return (
    <>
      <View
        {...getTestId('View.41196ef6-473f-4d5b-9f40-fe8614b06a26')}
        style={{backgroundColor: AppStylesV2.background_default, flex: 1}}>
        <AppHeader
          headerText={t('foodPickup.otp', 'OTP')}
          withHeaderIcon={true}
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => {
              navigation.goBack();
            },
          }}
        />
        <OTPV2
          {...getTestId('OTPV2.671842cd-7749-410c-b5c8-8ea4cbb481c0')}
          autoFocus={true}
          submitting={isSubmitting}
          onSubmit={onOTPSubmit}
          resendAction={resendOTP}
          title={t('authentication.verificationCode')}
          message={t('authentication.messages.3') + ' 05XXXX' + lastFourDigit}
          forceResend={forceResend}
          setForceResend={setForceResendState}
          close={() => {}}
          isPage={false}
        />
        <Loader
          {...getTestId('Loader.96821c81-a0c2-401b-b420-7c232e103e1f')}
          visible={isSubmitting}
        />
      </View>
    </>
  );
};
