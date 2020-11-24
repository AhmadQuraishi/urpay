// @flow

import {combineReducers} from 'redux';
import {CLEAR_REDUCER} from '../redux.actions/clearRedcuers';
import Toast from './toasts';
import UserDetails from "./userDetails";
import LoginStatus from "./loginStatus";
import LoginProcessData from "./loginProcessData";
import type {LoginProcessDataType, LoginStatusType, UserDetailsType} from "../types";


export type ReducerTypes = {
    UserDetails: UserDetailsType,
    LoginProcessStatues: LoginProcessDataType,
    LoginStatus: LoginStatusType,

}

const appReducer: ReducerTypes = combineReducers({
    Toast: Toast,
    UserDetails: UserDetails,
    LoginStatus: LoginStatus,
    LoginProcessStatues: LoginProcessData
});

const RootReducer = (state, action) => {
    if (action.type === CLEAR_REDUCER) {
        state = undefined;
    }
    return appReducer(state, action);
};


export default RootReducer;
