import {useCallback, useMemo} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {SetToast} from 'src/redux/redux.actions';

import SadadUtils, {BILL_CASES} from '../../util';

export const useSadadAmountController = () => {
  const dispatch = useDispatch();

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadEnterAmount'>>();

  const {bill, provider} = route.params || {};

  const {
    billAmount,
    billRecordsList,
    minPaymentAmount,
    maxPaymentAmount,
    billStatusCode,
    typeOfPayment,
  } = bill;

  const {exactPaymentRequired} = billRecordsList?.[0] || {};

  const billCase = SadadUtils.GetBillCase({
    billStatusCode,
    exactPaymentRequired,
    typeOfPayment,
    billAmount,
  });

  const suggestedAmounts = useMemo(() => ['20', '50', '150', '300'], []);

  const initialValue =
    parseFloat(billAmount as string) > 0 ? String(billAmount) : '';

  const hint = useMemo(() => {
    switch (billCase) {
      case BILL_CASES.PREPAID_BILL:
        return {key: 'SadadN.RegularPay.Hint'};

      case BILL_CASES.PARTIALLY_PAID:
      case BILL_CASES.UNPAID_ACCEPTS_PARTIAL:
        return {
          key: 'SadadN.PartialBill.Hint',
          interpolationMap: {amount: billAmount},
        };

      case BILL_CASES.PAID_ACCEPTS_OVERPAY:
      case BILL_CASES.OVERPAID_ACCEPTS_OVERPAY:
        return {
          key: 'SadadN.Overpayment.Hint',
          interpolationMap: {amount: billAmount},
        };

      default:
        return '';
    }
  }, [billAmount, billCase]);

  const onPressNext = useCallback(
    (amount: number) => {
      const message = SadadUtils.GetAmountError({
        maxPaymentAmount,
        minPaymentAmount,
        amount,
        exactPaymentRequired,
        billAmount,
      });
      if (message) {
        dispatch(SetToast(message, 'danger'));
      } else {
        navigation.navigate(PrivateRoutes.SADAD.PAY_CONFIRMATION, {
          bills: [{...bill, billEntered: amount, provider}],
        });
      }
    },
    [provider, bill]
  );

  return {
    hint,
    suggestedAmounts,
    initialValue,
    onPressNext,
  };
};
