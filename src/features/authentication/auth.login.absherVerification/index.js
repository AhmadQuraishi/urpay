// @flow

import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from 'urpay/api';
import {Loader} from '../../../components/Loader';
import {useNavigation} from '@react-navigation/core';
import {PublicRoutes, PrivateRoutes} from '../../../routes/RoutesList';
import {
  LOGIN_STATUS,
  SetLoginProcessDataAction,
  SetToast,
} from 'src/redux/redux.actions';
import {
  getMobile,
  getPoiNumber,
  getLoginStatus,
} from 'src/redux/redux.selectors';

type Props = {
  close: () => void,
};
export const Login_ChangeMobile_AbsherVerification = (props: Props) => {
  const dispatch: any = useDispatch();
  const navigation = useNavigation();
  const loginPoiNumber = useSelector(getPoiNumber);
  const loginMobile = useSelector(getMobile);
  const LoginStatus = useSelector(getLoginStatus);

  React.useEffect(() => {
    initiateRequest();

    return () => {
      props.close();
    };
  }, []);

  const initiateRequest = async () => {
    const consumerId: string = loginPoiNumber;
    try {
      const response =
        await API.API_Calls.Authentication.initiateAbsherChangeMobile({
          consumerId: consumerId,
          newMobile: loginMobile,
        });

      // response.body.
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        props.close();
        return;
      } else {
        //store values in redux state
        dispatch(
          SetLoginProcessDataAction({
            absherOTPRef: response.body.otpReference,
            isTahakookVerified: response.body.isTahakookVerified,
          })
        );
        API.setHeaderData({
          otpToken: response.body.otpToken,
          xVerificationToken: response.body.xVerificationToken,
        });
        if (LoginStatus === LOGIN_STATUS.DEVICE_LOGGED_IN) {
          navigation.push(
            PublicRoutes.AUTHENTICATION
              .LOGIN_CHANGE_MOBILE_ABSHER_VERIFICATION_OTP,
            {onClose: props.close}
          );
        } else if (LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
          navigation.push(
            PrivateRoutes.DASHBOARD.Login_ChangeMobile_AbsherVerification_OTP,
            {onClose: props.close}
          );
        } else {
          navigation.push(
            PublicRoutes.AUTHENTICATION
              .LOGIN_CHANGE_MOBILE_ABSHER_VERIFICATION_OTP,
            {onClose: props.close}
          );
        }
        //close will stop the loader
        props.close();
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
      props.close();
    }
  };

  return (
    <Loader
      {...getTestId('Loader.c04c30e0-5323-4e7b-94c4-f0d654fb6b4b')}
      visible={true}
    />
  );
};
