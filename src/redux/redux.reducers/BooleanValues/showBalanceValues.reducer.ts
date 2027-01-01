import {SET_SHOW_BALANCE} from 'urpay/redux/redux.actions';

const ShowBalance = (state: Boolean = false, {type, payload}) => {
  switch (type) {
    case SET_SHOW_BALANCE:
      return payload;
    default:
      return state;
  }
};

export default ShowBalance;
