// @flow

import {
  SET_SELECTED_TRANSACTION,
  CLEAR_SELECTED_TRANSACTION,
} from 'urpay/redux/redux.actions';

export const SetTransaction = (
  id: string,
  amount: number
): {type: string; payload: {id: string; amount: number}} => ({
  type: SET_SELECTED_TRANSACTION,
  payload: {id, amount},
});

export const ClearSelectedTransaction = (): {type: string} => ({
  type: CLEAR_SELECTED_TRANSACTION,
});
