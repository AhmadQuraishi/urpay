//@flow

import type {LookupReturnType} from '../types';
import API from '../../../api';
import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';

type ReturnType = {
  lookupLoading: boolean,
  getLookups: (lookupType?: string) => Promise<null | LookupReturnType>,
};

export const useLookups = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const getLookups = useCallback(
    async (lookupType?: string) => {
      try {
        setLoading(true);
        const lookups =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.GetLookups.getLookups({
            lookupType: lookupType,
          });
        if (lookups.withError) {
          dispatch(SetToast(API.getErrorMessage(lookups.errorCode), 'danger'));
          return null;
        }
        return lookups?.body;
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return null;
      } finally {
        setLoading(false);
      }
    },
    [dispatch, t],
  );

  return {lookupLoading: loading, getLookups};
};
