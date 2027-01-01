// @flow

import * as React from 'react';
import {useState} from 'react';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';

import {useDispatch, useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useTranslation} from 'react-i18next';

import type {AutoTopupData} from '../autoTopupModal';
import type {ValidateAutoTopupResType} from '../../../../api/family.types';

type ReturnType = {
  validateTopupLoading: boolean,
  validateTopup: (
    data: AutoTopupData
  ) => Promise<
    | ValidateAutoTopupResType['body']?.['familyAutoTopupConfigValidateResponses']
    | null,
  >,
};

export const useTopupValidate = (): ReturnType => {
  const userWallets = useSelector(getUserWallets);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [loading, setLoading] = useState(false);

  const validateTopup = async (data: AutoTopupData) => {
    setLoading(true);
    try {
      const response: ValidateAutoTopupResType =
        await API.API_Calls.Family.validateAutoTopup({
          ...data,
          amount: parseFloat(data.amount),
          durationValue: data.durationValue
            ? parseInt(data.durationValue)
            : undefined,

          headWalletNumber: userWallets[0].id,
        });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      const {familyAutoTopupConfigValidateResponses} = response.body || {};

      return familyAutoTopupConfigValidateResponses;
    } catch (e) {
      console.error('validateTopup', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {validateTopupLoading: loading, validateTopup};
};
