import {SET_CONTACTS_LIST_ACTION} from 'urpay/redux/redux.actions';

const ContactsList = (state = null, action) => {
  if (action.type === SET_CONTACTS_LIST_ACTION) {
    return [...action.payload];
  }
  return state;
};

export default ContactsList;
