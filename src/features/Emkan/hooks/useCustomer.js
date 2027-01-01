//@flow

import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import API from '../../../api';

type ReturnType = {
  createCustomer: (email: string) => Promise<boolean>,
  customerLoading: boolean,
};

export const useCustomer = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const createCustomer = useCallback(
    async (email: string) => {
      if (!Util.Functions.HandleEmailChanging(email)) {
        dispatch(SetToast(t('Emkan.Email.ErrorMsg2')), 'danger');
        return false;
      }
      try {
        setLoading(true);
        const customer =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.CreateCustomer.createCustomer(
            {email, purpose: 'Loan Request'},
          );
        if (customer.withError) {
          dispatch(SetToast(API.getErrorMessage(customer.errorCode), 'danger'));
          return false;
        }
        return true;
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch, t],
  );

  return {customerLoading: loading, createCustomer};
};
