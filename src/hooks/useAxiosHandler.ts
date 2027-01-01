// @flow
import axios from 'axios';
import React from 'react';
import {DeviceEventEmitter} from 'react-native';
import {getDeviceName} from 'react-native-device-info';

import {RootReducer} from '../../App';
import i18n from '../i18next/i18n';

import {onGameExecuted} from 'src/features/gameContainer/utils/functions';
import API from 'urpay/api';
import {
  LOGIN_STATUS,
  SetInternetConnectionStatus,
  SetLoginProcessDataAction,
  SetLoginStatus,
  SetToast,
} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import {verifyResponseIntegrity} from 'src/util/responseSignature';
import RemoteConfig from 'src/util/remoteConfig';

const showLogs = false;

const UseAxiosHandler = () => {
  React.useEffect(() => {
    setDeviceName().then();
    axiosFun();
  }, []);

  const axiosFun = () => {
    axios.interceptors.request.use((request) => {
      // console.log(
      //   `=========== REQUEST ==============\n${request.url}\n${JSON.stringify(
      //     request,
      //   )}`,
      // );
      return request;
    });

    axios.interceptors.response.use(async (response) => {
      onGameExecuted(response).then();
      return response;
    });

    // Response-integrity guard: verifies app version, response freshness
    // (timestampUTC ±30 min) and the RSA signature. On any failure a
    // logged-in user is forced back to the passcode screen to re-authenticate,
    // otherwise the user is pushed to the force-update flow. Checks are skipped
    // when the response doesn't carry the relevant field/header.
    axios.interceptors.response.use(async (response) => {
      if (!RemoteConfig.isXResponseSignatureEnabled()) {
        return response;
      }
      const result = await verifyResponseIntegrity(
        response.headers,
        response.data
      );
      if (!result.ok) {
        handleIntegrityFailure();
        return Promise.reject({
          response,
          message: 'RESPONSE_INTEGRITY_FAILED',
          reason: result.reason,
        });
      }
      return response;
    });

    // check if the session timed out
    axios.interceptors.response.use(
      (response) => {
        if (RootReducer.getState().isInternetReachable === false) {
          RootReducer.dispatch(SetInternetConnectionStatus('connected'));
        }
        return response;
      },
      async (error) => {
        //check if another user logged in using same user name
        if (
          ['E200986'].indexOf(error?.response?.data?.header?.status?.code) > -1
        ) {
          //adding a condition to prevent calling it in case of new login happened
          let now = new Date();
          let diffInSec =
            (now.getTime() - (API.lastLoginDate?.getTime() || 0)) / 1000;
          if (diffInSec > 10) {
            RootReducer.dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
          }
          return Promise.reject(error);
        } else if (
          ['E700011', 'E700018'].indexOf(
            error?.response?.data?.header?.status?.code
          ) > -1
        ) {
          logUserOut().then();
        } else {
          return Promise.reject(error);
        }
      }
    );
  };
  // Logged-in users are sent to the passcode screen to re-authenticate;
  // everyone else is routed to the force-update flow.
  const handleIntegrityFailure = () => {
    const {LoginStatus} = RootReducer.getState();
    if (LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
      RootReducer.dispatch(SetLoginProcessDataAction({showPasscode: true}));
      RootReducer.dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
    } else {
      DeviceEventEmitter.emit(
        Util.Constants.EVENTS_LIST.FORCE_FEATURE_UPDATE
      );
    }
  };

  const setDeviceName = async () => {
    const deviceName = await getDeviceName();
    //set device name globally to be accessed anywhere in the application.
    global.deviceName = deviceName;
  };

  const logUserOut = async () => {
    try {
      await Util.SharedProcess.Logout();
      RootReducer.dispatch(SetToast(i18n.t('general.messages.22'), 'warning'));
    } catch (e) {
      console.error('logUserOut', e);
    }
  };
};

export default UseAxiosHandler;
