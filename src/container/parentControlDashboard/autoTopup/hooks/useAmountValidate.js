import * as React from 'react';
import {SetToast} from 'urpay/redux/redux.actions';

import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {getUserAllowedTransactionRequestTypes} from 'urpay/redux/redux.selectors';

export const useAmountValidate = (member) => {
  const allowedTransactionRequestTypes = useSelector(
    getUserAllowedTransactionRequestTypes
  );

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const validateAmount = async (originalAmount) => {
    const limit =
      _.find(
        allowedTransactionRequestTypes,
        (o) => o.transactionRequestTypeCode === 'FAMILY_TOPUP'
      )?.maxTransactionAmountLimit ?? 1500;

    if (originalAmount > limit) {
      dispatch(
        SetToast(
          t('family.autoTopup.invalidAmount', {
            limit: limit,
          }),
          'danger'
        )
      );
      return false;
    }
    return true;
  };

  return {
    validateAmount,
  };
};
