import {SET_OPTIMIZED_LIST_ACTION} from 'urpay/redux/redux.actions';

const OptimizedContacts = (state = null, {type, payload}) => {
  switch (type) {
    case SET_OPTIMIZED_LIST_ACTION:
      return payload;
    default:
      return state;
  }
};

export default OptimizedContacts;
