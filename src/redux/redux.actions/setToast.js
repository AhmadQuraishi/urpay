// @flow

import API from 'urpay/api';
import {SET_TOAST_ACTION, CLEAR_TOAST_ACTION} from 'urpay/redux/redux.actions';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import i18n from 'src/i18next/i18n';
export const SetToast = (
  message: LabelTranslationType | {message: string, errorCode: string},
  status: 'danger' | 'warning' | 'success',
  showInParent: boolean = true
): {type: string, payload: any} => {
  if (typeof message === 'object' && 'key' in message) {
    return {
      type: SET_TOAST_ACTION,
      payload: {
        message: i18n.t(message.key, message.interpolationMap),
        status,
        showInParent,
      },
    };
  } else if (typeof message === 'object') {
    return {
      type: SET_TOAST_ACTION,
      payload: {
        message: message?.message,
        errorCode: message?.errorCode,
        status,
        showInParent,
      },
    };
  } else if (typeof message === 'string') {
    return {
      type: SET_TOAST_ACTION,
      payload: {
        message,
        status,
        showInParent,
      },
    };
  }
  return {
    type: SET_TOAST_ACTION,
    payload: {
      message: API.getErrorMessage('somethingWrong')?.message,
      status: 'warning',
      showInParent: true,
    },
  };
};

export const ClearToast = () => {
  return {type: CLEAR_TOAST_ACTION};
};
