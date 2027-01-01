import {SetToast} from 'urpay/redux/redux.actions';

import _ from 'lodash';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {getUserTierDetails} from 'urpay/redux/redux.selectors';

export const useAmountValidate = (member) => {
  const tierDetails = useSelector(getUserTierDetails);

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const validateAmount = async (originalAmount, isSaving) => {
    const limit =
      _.find(
        tierDetails.allowedTransactionRequestTypes,
        (o) => o.transactionRequestTypeCode === 'FAMILY_TOPUP'
      )?.maxTransactionAmountLimit ?? 1500;
    if (originalAmount > limit && isSaving) {
      dispatch(
        SetToast(
          t('FamilyWallets.MissDetails1.ErrorMsg3', {
            limit: limit,
          }),
          'danger'
        )
      );
      return false;
    } else if (originalAmount > limit) {
      dispatch(
        SetToast(
          t('FamilyWallets.MissDetails2.ErrorMsg3', {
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
