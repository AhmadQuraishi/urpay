import {SET_CONTACTS_LIST_ACTION} from '../redux.actions/setContactsList';

const ContactsList = (state = null, action) => {
    if (action.type === SET_CONTACTS_LIST_ACTION) {
        return [...state || [], ...action.payload];
    }
    return state;
};

export default ContactsList;
