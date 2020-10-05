import {combineReducers} from 'redux';
import {CLEAR_REDUCER} from '../redux.actions/clearRedcuers';
import Toast from './toasts';
import UserDetails from "./userDetails";
import type {UserDetailsType} from "./userDetails";
import LoginStatus from "./loginStatus";


export type ReducerTypes = {
    UserDetails: UserDetailsType,

}

const appReducer = combineReducers({
    Toast: Toast,
    UserDetails: UserDetails,
    LoginStatus: LoginStatus
});

const RootReducer = (state, action) => {
    if (action.type === CLEAR_REDUCER) {
        state = undefined;
    }
    return appReducer(state, action);
};


export default RootReducer;
