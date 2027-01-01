import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';

import {getUserMobile} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import API from 'src/api';
import {IAddNewNumberProps} from './types';

const useController = ({onConfirm, onClose}: IAddNewNumberProps) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userMobile = useSelector(getUserMobile);
  const [number, setNumberRaw] = useState('');
  const [loading, setLoading] = useState(false);

  const setNumber = useCallback((val: string) => {
    setNumberRaw(Util.Functions.ConvertArabicNumberToEnglish(val));
  }, []);

  const isButtonDisabled =
    loading || number.length !== 10 || number[0] !== '0' || number[1] !== '5';

  const onSubmit = useCallback(async () => {
    const newMobile = `${Util.Constants.COUNTRY_CODE}${number.substring(1)}`;

    if (!Util.Functions.ValidateMobile(number, 'SA')) {
      onClose?.();
      dispatch(SetToast(t('MoneyReq.ContactName.ErrorMsg'), 'danger'));
      return;
    }
    if (newMobile === userMobile) {
      onClose?.();
      dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg2'), 'danger'));
      return;
    }

    setLoading(true);
    try {
      const res: any =
        await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
          mobile: newMobile,
        });
      if (res?.withError === true) {
        onClose?.();
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
        return;
      }
      const body = res?.body;
      if (!body?.name) {
        onClose?.();
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
        return;
      }
      const fullName = Util.Functions.IsArabic()
        ? body.name?.ar
        : body.name?.en;
      onConfirm({
        fullName: fullName || '',
        mobile: newMobile,
        img: '',
      });
    } catch (e: any) {
      onClose?.();
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [onConfirm, onClose, dispatch, t, number, userMobile]);

  return {number, setNumber, isButtonDisabled, loading, onSubmit};
};

export default useController;
