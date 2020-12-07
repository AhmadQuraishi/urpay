// @flow

import {combineReducers} from 'redux';
import {CLEAR_REDUCER} from '../redux.actions/clearRedcuers';
import Toast from './toasts';
import UserDetails from "./userDetails";
import LoginStatus from "./loginStatus";
import LoginProcessData from "./loginProcessData";
import type {ContactsListType, LoginProcessDataType, LoginStatusType, UserDetailsType} from "../types";
import ContactsList from "./contactsList";


export type ReducerTypes = {
    UserDetails: UserDetailsType,
    LoginProcessStatues: LoginProcessDataType,
    LoginStatus: LoginStatusType,
    ContactsList: ContactsListType

}

const appReducer: ReducerTypes = combineReducers({
    Toast: Toast,
    UserDetails: UserDetails,
    LoginStatus: LoginStatus,
    LoginProcessStatues: LoginProcessData,
    ContactsList: ContactsList
});

const RootReducer = (state, action) => {
    if (action.type === CLEAR_REDUCER) {
        state = undefined;
    }
    return appReducer(state, action);
};


export default RootReducer;
