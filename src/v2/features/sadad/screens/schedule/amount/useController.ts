import {useCallback, useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';

import {SetIsTabsShowing, SetToast} from 'src/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';

import {Util} from 'src/util';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useLimitConsumption} from 'src/hooks/useLimitConsumption';
import i18n from 'src/i18next/i18n';

export const useSadadAmountController = () => {
  const dispatch = useDispatch();

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadBillScheduleAmount'>>();

  const {limit, getConsumption} = useLimitConsumption();

  const userWallets = useSelector(getUserWallets);
  const {bill, initialValue, callback} = route.params || {};

  const {minPaymentAmount, maxPaymentAmount} = bill || {};
  const minAmount = Number(minPaymentAmount) || 1;
  const totalDailyLimitOutgoing =
    limit?.totalDailyOutgoingConsumption +
    limit?.totalDailyOutgoingRemainingLimit;
  const maxAmount = Number(maxPaymentAmount) || Number(totalDailyLimitOutgoing);

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    getConsumption(userWallets?.[0]?.id, 'OUTGOING');
  }, []);

  const suggestedAmounts = useMemo(() => ['100', '150', '200', '500'], []);

  const hint: LabelTranslationType = useMemo(
    () => ({
      key: 'neopC&P.Min.Hint1',
      interpolationMap: {
        value1: Util.Functions.MoneyFormat(minAmount),
        value2: Util.Functions.MoneyFormat(maxAmount),
      },
    }),
    [maxAmount, minAmount]
  );

  const onPressNext = useCallback(
    (amount: number) => {
      const num = Number(amount);
      if (num < minAmount || num > maxAmount) {
        dispatch(
          SetToast(
            i18n.t('Topup.AutoTopup.ErrorMsg', {
              amount1: Util.Functions.MoneyFormat(minAmount),
              amount2: Util.Functions.MoneyFormat(maxAmount),
            }),
            'danger'
          )
        );
      } else {
        callback?.(amount);
        navigation.goBack();
      }
    },
    [callback, dispatch, maxAmount, minAmount, navigation]
  );

  return {
    hint,
    suggestedAmounts,
    initialValue,
    onPressNext,
  };
};
