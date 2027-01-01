//@flow
import {useEffect, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Keyboard} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment/moment';

import API from 'src/api';
import {topupUtils} from 'src/container/addMoney/utils';
import {useLimitConsumption} from 'src/hooks/useLimitConsumption';
import {SetIsTabsShowing, SetToast} from 'src/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {Util} from 'src/util';
import type {ValidateQRCashOutReq} from 'src/features/cashout/api/types';

//$FlowFixMe
const useController = () => {
  const [amount, setAmount] = useState('');
  const [validating, setValidating] = useState(false);

  const modalRef = useRef<any>();

  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const userWallets = useSelector(getUserWallets);

  const {limit, getConsumption} = useLimitConsumption();

  useEffect(() => {
    getConsumption(userWallets[0].id, 'OUTGOING');
  }, [userWallets[0].id]);

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, [dispatch]);

  const amountMultiple = useMemo(() => {
    return Util.RemoteConfig.getCashOutConfig().amountMultiple || 1;
  }, []);

  const onEnterAmount = (val: string) => {
    val = Util.Functions.ConvertArabicNumberToEnglish(val);
    if (!isNaN(val) && topupUtils.ValidateAmount(val, 5, 2)) {
      setAmount(val);
    }
  };

  const onValidateAmount = async () => {
    try {
      setValidating(true);
      const payload: ValidateQRCashOutReq = {
        walletNumber: userWallets[0].id,
        transactionRequestType: 'PAY_QR_ATM_ONUS',
        amount: {
          value: Number(amount),
          currency: 'SAR',
        },
      };
      const response = await API.API_Calls.CashOut.validateQRCashOut(payload);
      if (response.withError) {
        throw response;
      }
      API.setHeaderData({ATMQRToken: response.http_header?.ATMQRToken});
      const createRes = await API.API_Calls.CashOut.createQRCashOut({
        ...payload,
        clientTimestamp: moment().format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      });
      if (createRes.withError) {
        throw createRes;
      }
      API.setHeaderData({ATMQRToken: createRes.http_header?.ATMQRToken});
      navigation.navigate(PrivateRoutes.CASHOUT.SCAN);
    } catch (e) {
      console.error({onValidateAmountError: e, message: e?.message});
      if (e?.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
        Keyboard.dismiss();
        modalRef.current.open('top');
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    } finally {
      setValidating(false);
    }
  };

  const onPressNext = () => {
    if (Number(amount) % amountMultiple !== 0) {
      dispatch(
        SetToast(
          t('CashATMs.NoBalance.ErrorMsg1', {value: amountMultiple}),
          'danger'
        )
      );
    } else if (Number(amount) > limit.totalDailyOutgoingRemainingLimit) {
      dispatch(SetToast(t('CashATMs.NoBalace.ErrorMsg3'), 'danger'));
    } else if (Number(amount) > limit.totalMonthlyOutgoingRemainingLimit) {
      dispatch(SetToast(t('CashATMs.NoBalance.ErrorMsg2'), 'danger'));
    } else {
      onValidateAmount();
    }
  };

  return {
    amountMultiple,
    onPressNext,
    onEnterAmount,
    validating,
    amount,
    limit,
    modalRef,
  };
};

export default useController;
