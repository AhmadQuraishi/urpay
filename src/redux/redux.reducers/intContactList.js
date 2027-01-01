import {SET_INT_CONTACTS_LIST_ACTION} from '../redux.actions';

const IntContactList = (state = null, action) => {
  if (action.type === SET_INT_CONTACTS_LIST_ACTION) {
    return [...action.payload];
  }
  return state;
};

export default IntContactList;
