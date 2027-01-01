import {SET_IS_OCCASION} from 'urpay/redux/redux.actions';

const IsOccasion = (state: boolean = false, {type, payload}) => {
  switch (type) {
    case SET_IS_OCCASION:
      return payload;
    default:
      return state;
  }
};

export default IsOccasion;
