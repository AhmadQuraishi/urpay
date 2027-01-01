// @flow

import {SET_USER_DETAILS} from 'urpay/redux/redux.actions';
import type {UserDetailsType} from 'urpay/redux/types';

/**
 * Set user details, can pass all the data or partial
 * @param userDetails
 * @returns {{payload: {mobile: string, id: string}, type: string}}
 * @constructor
 */
export const SetUserDetails = (
  payload: Partial<UserDetailsType>
): {
  type: string;
  payload: any;
} => ({type: SET_USER_DETAILS, payload: payload});
