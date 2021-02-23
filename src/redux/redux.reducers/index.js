// @flow

import {combineReducers} from 'redux';
import {CLEAR_REDUCER} from '../redux.actions/clearRedcuers';
import Toast from './toasts';
import UserDetails from './userDetails';
import LoginStatus from './loginStatus';
import LoginProcessData from './loginProcessData';
import type {
    ContactsListType, IsTabsShowingType,
    LoginProcessDataType,
    LoginStatusType, NotificationCounterType,
    ShowComingSoonType, ToastType,
    UserDetailsType,
} from '../types';
import ContactsList from './contactsList';
import ShowComingSoon from './showComingSoon';
import IsTabsShowing from './IsTabsShowing';
import NotificationsCounter from './notificationsCounter';


export type ReducerTypes = {
    UserDetails: UserDetailsType,
    LoginProcessStatues: LoginProcessDataType,
    LoginStatus: LoginStatusType,
    ContactsList: ContactsListType,
    ShowComingSoon: ShowComingSoonType,
    IsTabsShowing: IsTabsShowingType,
    Toast: ToastType,
    NotificationsCounter: NotificationCounterType
}

const appReducer: ReducerTypes = combineReducers({
    Toast: Toast,
    UserDetails: UserDetails,
    LoginStatus: LoginStatus,
    LoginProcessStatues: LoginProcessData,
    ContactsList: ContactsList,
    ShowComingSoon: ShowComingSoon,
    IsTabsShowing: IsTabsShowing,
    NotificationsCounter: NotificationsCounter,
});

const RootReducer = (state, action) => {
    if (action.type === CLEAR_REDUCER) {
        state = undefined;
    }
    return appReducer(state, action);
};


export default RootReducer;
