export const SET_CONTACTS_LIST_ACTION = 'set-contacts-list-actions';

export const SetContactsListAction = (contacts) => {
    return ({type: SET_CONTACTS_LIST_ACTION, payload: contacts});
}
