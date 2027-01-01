import {SET_INT_CONTACTS_LIST_ACTION} from 'urpay/redux/redux.actions';

export const SetIntContactsList = (contacts) => {
  return {type: SET_INT_CONTACTS_LIST_ACTION, payload: contacts};
};
