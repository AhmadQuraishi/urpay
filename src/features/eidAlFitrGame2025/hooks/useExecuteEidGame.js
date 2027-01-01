//@flow

import type {
  ExecuteEidGameResType,
  ValidateEidGameEligibilityResType,
} from '../api/eidAlFitrGame.types';

import {SetToast} from '../../../redux/redux.actions/setToast';

import {useCallback, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from 'urpay/api';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import GameContext from '../context/GameContext';

type ReturnType = {
  executeEidGame: () => Promise<ExecuteEidGameResType | null>,
};

export const useExecuteEidGame = (): ReturnType => {
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);

  const walletNumber = userWallets[0].id;

  const executeEidGame = useCallback(async () => {
    try {
      const response = await API.API_Calls.EidAlFitrGame.executeEidGame({
        walletNumber: userWallets[0].id,
        transactionRequestType: 'EID_GAME_PRIZE',
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return null;
      }
      return (response.body: ExecuteEidGameResType);
    } catch (err) {
      dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
      return null;
    }
  }, [userWallets[0].id, dispatch]);

  return {executeEidGame};
};
