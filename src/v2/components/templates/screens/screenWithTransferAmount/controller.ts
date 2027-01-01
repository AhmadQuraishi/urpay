import {useCallback, useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useLimitConsumption} from 'src/hooks/useLimitConsumption';
import {
  getUserAvailableBalance,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {t} from 'i18next';
import _ from 'lodash';
import { SetToast } from 'urpay/redux/redux.actions';

interface IControllerProps {
  initialAmount?: string;
  consumptionType?: 'INCOMING' | 'OUTGOING';
  onSubmit?: (amount: number) => void;
  skipValidation?: boolean;
  transactionRequestTypeId?: string;
}

const useController = ({
  initialAmount = '',
  consumptionType,
  onSubmit,
  skipValidation,
  transactionRequestTypeId,
}: IControllerProps) => {
  const [amount, setAmount] = useState(initialAmount);
  const availableBalance = useSelector(getUserAvailableBalance);
  const {limit, getConsumption} = useLimitConsumption();
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);

  useEffect(() => {
    if (consumptionType && userWallets[0]?.id) {
      getConsumption(userWallets[0].id, consumptionType, transactionRequestTypeId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userWallets[0]?.id, consumptionType]);

  const onAmountChange = useCallback((value: string | number) => {
    setAmount(value.toString());
  }, []);

  const validateAndSubmit = useCallback(() => {
    if (Number(amount) <= 0 || amount === undefined || amount === '') {
      return;
    }
    
    if (!skipValidation) {
      if (Number(amount) > limit.totalDailyOutgoingRemainingLimit) {
        dispatch(SetToast(t('CashATMs.NoBalace.ErrorMsg3'), 'danger'));
        return;
      } else if (Number(amount) > limit.totalMonthlyOutgoingRemainingLimit) {
        dispatch(SetToast(t('CashATMs.NoBalance.ErrorMsg2'), 'danger'));
        return;
      }
    }

    onSubmit?.(Number(amount));
  }, [amount, availableBalance, onSubmit, dispatch, t, limit, skipValidation]);

  return {
    amount,
    onAmountChange,
    availableBalance,
    limit,
    validateAndSubmit,
  };
};

export default useController;
