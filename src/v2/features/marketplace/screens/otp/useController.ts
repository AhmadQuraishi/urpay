//@flow

import {useNavigation, useRoute} from '@react-navigation/core';
import React, {useCallback, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import API from 'urpay/api';
import {SetDMPSplitCartId, SetToast} from 'urpay/redux/redux.actions';
import {
  getCorrelationId,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import {resetWishlistItems} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {clearCorrelationId} from 'urpay/redux/redux.actions/MarketplaceCorrelationId';

const useController = () => {
  const {t} = useTranslation();
  const [isSubmittingOTP, setIsSubmittingOTP] = React.useState(false);
  const isOTPSubmitted = React.useRef(false);
  const userMobile = useSelector(getUserMobile);
  const lastFourDigit = userMobile.substr(userMobile.length - 4);
  const userWallets = useSelector(getUserWallets);
  const dispatch = useDispatch();
  const params = useRoute().params;
  const OTPData = params?.OTPData;
  const isGift = params?.isGift;
  const navigation = useNavigation();
  const routeParams = useRoute().params ?? {};
  const {isVirtual, selectedLocation} = routeParams ?? {};
  const correlationId = useSelector(getCorrelationId);

  const onOTPSubmit = useCallback(
    async (otp) => {
      try {
        if (otp?.length < 4 || isOTPSubmitted.current) {
          return;
        }
        isOTPSubmitted.current = true;
        setIsSubmittingOTP(true);
        const response = await API.API_Calls.Store.executePayment(
          {
            externalTransactionId: OTPData.externalTransactionId,
            mobileNumber: userMobile,
            otp: otp,
            otpReference: OTPData.otpReference,
            sourceConusmerWalletNumber: userWallets[0].id,
            ...(!isVirtual && {
              delivered_address: {
                latitude: selectedLocation?.latitude,
                longitude: selectedLocation?.longitude,
                address: selectedLocation?.address,
              },
            }),
          },
          correlationId
        );

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return Promise.reject();
        } else {
          onOtpSuccess();
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        dispatch(clearCorrelationId());
        return Promise.reject();
      } finally {
        setIsSubmittingOTP(false);
      }
      return Promise.resolve();
    },
    [
      OTPData,
      isVirtual,
      selectedLocation?.latitude,
      selectedLocation?.longitude,
      userMobile,
      userWallets,
    ]
  );

  const onOtpSuccess = useCallback(async () => {
    resetCurrentCartId();
    resetWishlistItems();
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.CART_UPDATED);
    dispatch(clearCorrelationId());
    navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_ORDER_RESULT, {
      orderId: OTPData.externalTransactionId,
      isGift,
      buyNow: routeParams?.buyNow,
    });
  }, [OTPData, routeParams?.buyNow]);

  const resendOTP = useCallback(async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.DMP_ORDER,
        otpRef: OTPData.otpReference,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return Promise.resolve();
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
      return Promise.resolve();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return Promise.reject();
    }
  }, [userMobile, OTPData]);

  const resetCurrentCartId = useCallback(() => {
    dispatch(SetDMPSplitCartId(null));
  }, []);

  return {
    t,
    isSubmittingOTP,
    onOTPSubmit,
    resendOTP,
    lastFourDigit,
  };
};
export default useController;
