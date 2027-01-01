import { useCallback } from "react";
import ScreenWithSuccess from "src/v2/components/templates/screens/screenWithSuccess";
import { useNavigation } from "@react-navigation/native";
import { SetLoginStatus } from "urpay/redux/redux.actions";
import {
  LOGIN_STATUS,

} from 'urpay/redux/redux.actions';
import { SetLoginProcessDataAction } from "urpay/redux/redux.actions";
import API from "urpay/api";
import AppContext from "urpay/utils/AppContext";
import { DISABLED_POST_BALANCE } from "urpay/utils/AppContext";
import { useDispatch } from "react-redux";
import React from "react";

const ChangePinCodeSuccess = () => {
  const dispatch = useDispatch();

  const onPressDone = useCallback(() => {
    AppContext.put(DISABLED_POST_BALANCE, false);
    API.setHeaderData({
      securityToken: undefined,
    });
    dispatch(
      SetLoginProcessDataAction({
        securityToken: undefined,
        refreshSecurityToken: undefined,
      })
    );
    // dispatch(SetLoginProcessDataAction({showPasscode: true}));
    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
  }, [dispatch]);

  return <ScreenWithSuccess
    titleLabel={{ key: 'SuccessMsg.Title' }}
    messageLabel={{ key: 'PINUpdated.SuccessMsg' }}
    primaryButton={{
      label: { key: 'General.Done' },
      onPress: onPressDone,
    }}
  />
};

export default React.memo(ChangePinCodeSuccess);