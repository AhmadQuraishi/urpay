import { Util } from "urpay/utils/index";
import { useTopupContext } from "../../../../context/topupContext";
import { useNavigation } from "@react-navigation/native";
import API from "src/api";
import { t } from "i18next";
import { SetToast } from "urpay/redux/redux.actions";
import { getUserWallets } from "urpay/redux/redux.selectors";
import { useDispatch, useSelector } from "react-redux";
import { Keyboard } from "react-native";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useCallback, useEffect, useState } from "react";
import { useLimitConsumption } from "src/v2/hooks/useLimitConsumption";

const useController = () => {
  const { setAmount, amount, flowType, cardInfo } = useTopupContext();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const dispatch = useDispatch();
  const { limit, getConsumption, consumptionLoading } = useLimitConsumption();
  const [dailyLimit, setDailyLimit] = useState(0);
  const amountSuggestions = Util.RemoteConfig.getTopUpAmountSuggestions();

  useEffect(() => {
    getConsumption(userWallets[0].id, 'INCOMING').then(() => {
      setDailyLimit(limit.totalDailyIncomingRemainingLimit || 0);
    });
  }, [userWallets[0].id]);


  const onSubmit = useCallback((amount: number) => {
    setAmount(amount);
    if (!cardInfo) {
      (navigation as any).navigate(PrivateRoutes.TOPUP.SELECT_CARD);
      return;
    }
    (navigation as any).navigate(PrivateRoutes.TOPUP.ENTER_CVV);


  }, [dailyLimit, amount, cardInfo]);

  const validateTxn = useCallback(async (amount: number) => {
    let paymentRequest;
    try {
      const validateResponse = await validateApplePayTxn(amount.toString());
      paymentRequest = await Util.Functions.SetApplePayPaymentDetails({
        id: 'apple_pay_payment',
        totalAmt: validateResponse.total.toString(),
        totalLabel: 'urpay',
        itemsList: [
          {
            label: t('topUp.applePayProductLabel'),
            value: amount.toString(),
          },
          { label: t('topUp.fees'), value: validateResponse.fees.toString() },
          { label: t('topUp.vat'), value: validateResponse.vat.toString() },
        ],
      });
      var paymentProcess = await paymentRequest.show();
      const { transactionIdentifier, paymentData, paymentMethod } =
        paymentProcess.details;
      const response = await API.API_Calls.TopUp.executeApplePay({
        walletNum: userWallets[0].id,
        amt: amount,
        currency: 'SAR',
        applePayToken: transactionIdentifier,
        paymentData: JSON.stringify(paymentData),
        cardNetwork: paymentMethod.network,
        cardSuffix: paymentMethod.displayName.split(' ')[1],
        transactionRequestType:
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
        cardType: paymentMethod.type,
      } as any);
      if (response.withError) {
        throw response;
      } else {
        paymentProcess.complete('success');
      }
    } catch (e: any) {
      console.error({ validateTxnError: e, message: e?.message });
      if (paymentProcess) {
        paymentProcess.complete('fail');
      }
      if (e?.errorCode === API.CONSTANTS.ERRORS.DAILY_LIMIT_EXCEEDED) {
        dispatch(
          SetToast(t('AddMoney.Limit.ErrorMsg', { amount: dailyLimit }), 'danger')
        );
      } else {
        if (paymentRequest?._state === 'closed') {
          return Promise.reject(e);
        }
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
      return Promise.reject(e);
    }
  }, [userWallets[0].id, limit]);

  const validateApplePayTxn = useCallback(async (
    txnAmt: string
  ): Promise<{ fees: number, vat: number, total: number }> => {
    try {
      const response = await API.API_Calls.TopUp.validateCardTopUp({
        amt: parseFloat(txnAmt),
        cardNetwork: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
        currency: Util.Constants.CURRENCY,
        walletNum: userWallets[0].id,
      } as any);
      if (response.withError) {
        throw response;
      }
      const fees = parseFloat(response.body[0]?.feeAmt.value);
      const vat = parseFloat(response.body[0]?.vatAmt.value);
      const total = parseFloat(txnAmt) + fees + vat;
      return Promise.resolve({ fees, vat, total });
    } catch (e: any) {
      console.error({ validateApplePayTxnError: e, message: e?.message });
      return Promise.reject(e);
    }
  }, [userWallets[0].id, limit]);

  const callApple = useCallback(async (amount: number) => {
    try {
      Keyboard.dismiss();
      await validateTxn(amount);
      (navigation as any).navigate(PrivateRoutes.TOPUP.TOPUP_SUCCESS);
    } catch (e) {
      console.error('callApple', e);
    }
  }, [validateTxn]);

  return {
    amount,
    setAmount,
    onSubmit,
    amountSuggestions,
    flowType
  }
}

export default useController;