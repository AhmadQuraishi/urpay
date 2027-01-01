import {
  CLEAR_SELECTED_TRANSACTION,
  SET_SELECTED_TRANSACTION,
} from 'urpay/redux/redux.actions';

function SelectedTransaction(state = null, {type, payload}: any) {
  switch (type) {
    case SET_SELECTED_TRANSACTION:
      return payload;
    case CLEAR_SELECTED_TRANSACTION:
      return null;
    default:
      return state;
  }
}

export default SelectedTransaction;
