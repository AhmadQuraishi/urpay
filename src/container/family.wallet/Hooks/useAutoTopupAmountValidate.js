//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {getUserTierDetails} from 'urpay/redux/redux.selectors';

type ReturnType = {
  validateAmount: (amount: number) => boolean,
};

export const useAutoTopupAmountValidate = (
  customMessage?: string,
  key?: string
): ReturnType => {
  const tierDetails = useSelector(getUserTierDetails);
  const allowedTransactionRequestTypes =
    tierDetails.allowedTransactionRequestTypes;

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const validateAmount = (originalAmount: number) => {
    let limit =
      _.find(
        allowedTransactionRequestTypes,
        (o) => o.transactionRequestTypeCode === 'FAMILY_AUTO_TOPUP'
      )?.maxTransactionAmountLimit || 1500;

    if (limit === -1) {
      limit = 1500;
    }

    if (originalAmount > limit) {
      dispatch(
        SetToast(
          t(
            customMessage || 'family.autoTopup.invalidAmount',
            key ? {[key]: limit} : [limit]
          ),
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
