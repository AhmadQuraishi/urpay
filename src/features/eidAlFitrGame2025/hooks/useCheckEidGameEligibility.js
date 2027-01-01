//@flow

import type {ValidateEidGameEligibilityResType} from '../api/eidAlFitrGame.types';

import {SetToast} from '../../../redux/redux.actions/setToast';

import {useCallback, useRef} from 'react';
import {useSelector} from 'react-redux';
import API from 'urpay/api';
import {getUserWallets} from 'urpay/redux/redux.selectors';

type ReturnType = {
  checkBudgetConsumed: () => Promise<ValidateEidGameEligibilityResType | null>,
};

export const useCheckEidGameEligibility = (): ReturnType => {
  const userWallets = useSelector(getUserWallets);

  const walletNumber = userWallets[0].id;

  const checkBudgetConsumed = useCallback(async () => {
    try {
      const response =
        await API.API_Calls.EidAlFitrGame.validateEidGameEligibility({
          walletNumber: userWallets[0].id,
          transactionRequestType: 'EID_GAME_PRIZE',
        });

      if (response.withError === true) {
        return null;
      }
      return (response.body: ValidateEidGameEligibilityResType);
    } catch (e) {
      return null;
    }
  }, [userWallets[0].id]);

  return {checkBudgetConsumed};
};
