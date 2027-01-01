import {SET_CONTACTS_LIST_ACTION} from 'urpay/redux/redux.actions';

export const SetContactsListAction = (contacts) => {
  return {type: SET_CONTACTS_LIST_ACTION, payload: contacts};
};
