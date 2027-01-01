//@flow

import * as React from 'react';
import {useState} from 'react';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';

import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {getUserWallets} from 'urpay/redux/redux.selectors';

import type {AutoTopupData, AutoTopupModalContextData} from '../autoTopupModal';
import type {CreateAutoTopupResType} from '../../../../api/family.types';

type ReturnType = {
  createAutoTopupLoading: boolean,
  createAutoTopup: (
    values: AutoTopupData
  ) => Promise<
    | CreateAutoTopupResType['body']?.['familyAutoTopupConfigCreateResponses']
    | null,
  >,
};

export const useTopupCreate = (): ReturnType => {
  const userWallets = useSelector(getUserWallets);

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [loading, setLoading] = useState(false);

  const createAutoTopup = async (data: AutoTopupData) => {
    setLoading(true);
    try {
      const response: CreateAutoTopupResType =
        await API.API_Calls.Family.createAutoTopup({
          ...data,
          headWalletNumber: userWallets[0].id,
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }

      const {familyAutoTopupConfigCreateResponses} = response.body || {};

      if (
        familyAutoTopupConfigCreateResponses?.every(
          (item) => item.statusCode !== 'I000000'
        )
      ) {
        dispatch(SetToast(t('FamilyWCreatTopup.ErrorMsg3'), 'danger'));
        return;
      }

      return familyAutoTopupConfigCreateResponses;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createAutoTopupLoading: loading,
    createAutoTopup,
  };
};
