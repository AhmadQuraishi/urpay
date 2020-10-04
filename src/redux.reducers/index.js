import {combineReducers} from 'redux';
import {CLEAR_REDUCER} from '../redux.actions/clearRedcuers';
import Toasts from './toasts';
import UserDetails from "./userDetails";
import type {UserDetailsType} from "./userDetails";


export type ReducerTypes = {
    UserDetails: UserDetailsType
}

const appReducer = combineReducers({
    Toasts: Toasts,
    UserDetails: UserDetails
});

const RootReducer = (state, action) => {
    if (action.type === CLEAR_REDUCER) {
        state = undefined;
    }
    return appReducer(state, action);
};


export default RootReducer;
