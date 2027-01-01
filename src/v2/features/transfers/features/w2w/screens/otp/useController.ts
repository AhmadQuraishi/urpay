import * as React from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';
import {StackActions} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {getUserWallets, getUserMobile} from 'urpay/redux/redux.selectors';
import {W2W_ERROR_CODES} from '../../constants/constants';

export type OTPSharedParams = {
  amount?: number;
  purpose?: string;
  note?: string;
  mobile?: string;
  formattedMobile?: string;
  beneficiaryName?: string;
  transferFees?: number;
  vatRate?: number;
  vatAmount?: number;
  totalAmount?: number;
  contact?: any;
  otpRef?: string;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute<RouteProp<Record<string, OTPSharedParams>, string>>();
  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);

  const params = React.useMemo(
    () => (route.params || {}) as OTPSharedParams,
    [route.params],
  );

  const isURPay = params.contact?.isURPay || params.contact?.isUrpay;

  const purpose = isURPay
    ? Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET
    : Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT;

  const formattedAmount = Util.Functions.MoneyFormat(
    Number(params.amount ?? 0),
  );

  const otpParams = React.useMemo(
    () => ({
      sourceWalletNumber: userWallets?.[0]?.id,
      targetMobileNumber: params.mobile,
      amount: Number(params.amount ?? 0).toString(),
    }),
    [userWallets, params.mobile, params.amount],
  );

  // Called by ScreenWithOTP only after OTP is successfully validated
  const onCompleteOTP = React.useCallback(async () => {
    try {
      const sourceWalletNumber = userWallets?.[0]?.id;
      const targetMobile = params.mobile;

      let response;
      if (isURPay) {
        response = await (API as any).API_Calls.Transfers.walletToMobileExecution({
          amt: Number(params.amount),
          currency: Util.Constants.CURRENCY,
          paymentDescription: params.note,
          paymentPurposeCode: params.purpose,
          paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
          sourceWalletNum: sourceWalletNumber,
          targetMobileNum: targetMobile,
        });
      } else {
        response = await (API as any).API_Calls.Transfers.moneyGift({
          amount: Number(params.amount),
          currency: 'SAR',
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
          targetMobileNumber: targetMobile,
          sourceWalletNumber: sourceWalletNumber,
        });
      }

      const requestId = response?.requestId;

      if (response?.withError === true) {
        if (response?.errorCode === W2W_ERROR_CODES.IVR_REQUIRED) {
          if (!requestId) {
            dispatch(SetToast('Request ID not found. Please try again.', 'danger'));
            return;
          }
          navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.IVR, {
            ...params,
            requestId,
          });
          return;
        }
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      try {
        await Util.SharedProcess.GetWalletDetails(sourceWalletNumber, true);
      } catch (_) {}

      const txnId = isURPay
        ? response?.body?.transactionId
        : response?.body?.transactionReferenceId;

      (API as any).setHeaderData({otpToken: undefined});

      navigation.dispatch(StackActions.popToTop());
      navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.SUCCESS, {
        amount: params.amount,
        purpose: params.purpose,
        note: params.note,
        mobile: params.mobile,
        formattedMobile: params.formattedMobile,
        beneficiaryName: params.beneficiaryName,
        contact: params.contact,
        txnId,
        referenceNumber: txnId,
      });
    } catch (error: any) {
      if (
        error?.errorCode === W2W_ERROR_CODES.IVR_REQUIRED ||
        error?.response?.errorCode === W2W_ERROR_CODES.IVR_REQUIRED
      ) {
        const requestId = error?.requestId || error?.response?.requestId;
        if (requestId) {
          navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.IVR, {
            ...params,
            requestId,
          });
          return;
        }
      }
      dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
    }
  }, [navigation, params, userWallets, dispatch, isURPay]);

  return {
    onCompleteOTP,
    purpose,
    otpParams,
    formattedAmount,
  };
};

export default useController;