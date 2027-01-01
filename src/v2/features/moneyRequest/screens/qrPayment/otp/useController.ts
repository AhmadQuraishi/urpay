import {
  RouteProp,
  StackActions,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {QRPaymentData, QR_PAYMENT_ERROR_CODES} from '../constants';

type RouteParams = {
  paymentData?: QRPaymentData;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);

  const paymentData = route.params?.paymentData;
  const amount = paymentData?.amount ?? 0;
  const sourceWalletNumber = userWallets?.[0]?.id;

  const purpose = Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET;

  const params = useMemo(
    () => ({
      sourceWalletNumber,
      targetMobileNumber: paymentData?.requesterMobileNumber,
      Amount: amount.toString(),
    }),
    [sourceWalletNumber, paymentData?.requesterMobileNumber, amount]
  );

  const formattedAmount = Util.Functions.MoneyFormat(amount);

  const transferParams = useMemo(() => {
    const mobile = paymentData?.requesterMobileNumber;
    return {
      amount,
      mobile,
      formattedMobile: mobile?.replace('+966', '0'),
      beneficiaryName: paymentData?.requesterName,
      contact: {isURPay: true, mobile},
    };
  }, [amount, paymentData]);

  const onCompleteOTP = useCallback(async () => {
    try {
      (API as any).setHeaderData({
        xVerificationToken: paymentData?.xVerificationToken,
      });

      const response =
        await API.API_Calls.MoneyRequest.executeMoneyRequestByQR({
          amountValue: amount,
          currency: 'SAR',
          sourceWalletNumber,
          targetWalletNumber: paymentData?.requesterWalletNumber,
          transactionDescription: '',
          transactionPurpose:
            Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
          expiryDate: paymentData?.expiryDate,
        });

      if (response.withError === true) {
        if (response.errorCode === QR_PAYMENT_ERROR_CODES.IVR_REQUIRED) {
          navigation.navigate(PRV_Routes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
            screen: PRV_Routes.TRANSFERS.W2W_TRANSFER.IVR,
            params: {...transferParams, requestId: response.requestId},
          });
          return;
        }
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      try {
        await Util.SharedProcess.GetWalletDetails(sourceWalletNumber, true);
      } catch (_) {}

      const txnId =
        response.body?.transactionReferenceId ?? response.body?.transactionId;

      navigation.dispatch(StackActions.popToTop());
      navigation.navigate(PRV_Routes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
        screen: PRV_Routes.TRANSFERS.W2W_TRANSFER.SUCCESS,
        params: {...transferParams, txnId, referenceNumber: txnId},
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    }
  }, [
    amount,
    sourceWalletNumber,
    paymentData,
    transferParams,
    dispatch,
    navigation,
  ]);

  return {
    onCompleteOTP,
    purpose,
    params,
    formattedAmount,
  };
};

export default useController;
