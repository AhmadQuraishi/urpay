import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions";
import { getMobile, getPoiNumber, getUserConsumerId } from "urpay/redux/redux.selectors";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Util } from "urpay/utils";
import { handleError } from "urpay/utils/errorHandler";
import { useTranslation } from "react-i18next";
import API from "urpay/api";
import React from "react";
import { PrivateRoutes } from "src/v2/routes/RoutesList";

const useController = () => {
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch();
    const loginMobile = useSelector(getMobile);
    const loginPoiNumber = useSelector(getPoiNumber);
    const loginConsumerId = useSelector(getUserConsumerId);
    const navigation = useNavigation<any>();
    const route = useRoute();
    const { oldPasscode, newPasscode } = route.params as { oldPasscode: string, newPasscode: string };
    const { t } = useTranslation();
  
    const changePasscode = React.useCallback(async (): Promise<boolean> => {
      const response = await API.API_Calls.Authentication.changeConsumerPasscode({
        action: 'update',
        currentPass: oldPasscode,
        newPasscode,
        userName: loginPoiNumber,
      } as any);

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return false;
      }

      try {
        const registerDeviceResponse =
          await API.API_Calls.Authentication.consumerRegisterDevice({
            passcode: newPasscode,
            mobile: loginMobile,
            poiNum: loginPoiNumber,
          } as any);

        // store the new device token and refresh token, and set the token in the header
        await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
          deviceToken: registerDeviceResponse.body.deviceToken,
          refreshDeviceToken: registerDeviceResponse.body.refreshDeviceToken,
        });
        API.setHeaderData({
          deviceToken: registerDeviceResponse.body.deviceToken,
        });

        const isBioEnabled = await AsyncStorage.getItem(
          Util.Constants.ASYNC_STORAGE_KEYS.BIO
        );
        if (isBioEnabled === 'true') {
          await Util.Functions.EnabledBio(loginConsumerId, newPasscode);
        }

        API.setHeaderData({
          otpToken: undefined,
          fpLong: API.headerData.long,
          fpLat: API.headerData.lat,
        });

        dispatch(SetToast(t('authentication.messages.25'), 'success'));
        return true;
      } catch (e) {
        handleError(e, dispatch, navigation);
        return false;
      }
    }, [oldPasscode, newPasscode, loginPoiNumber, loginMobile, loginConsumerId, dispatch, t, navigation]);

    const onSubmit = React.useCallback(
      async (OTP: string) => {
        try {
          setIsLoading(true);
          const result =
            await API.API_Calls.Authentication.passwordResetAuthorization({
              mobileNumber: loginMobile,
              poiNumber: loginPoiNumber,
              action: 'update',
            } as any);
          if (result.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(result.errorCode), 'danger')
            );
            setIsLoading(false);
            return;
          } else if (result.body.status === 'Denied') {
            dispatch(SetToast(t('API ERROR'), 'warning'));
            setIsLoading(false);
            return;
          }
          API.setHeaderData({ otpToken: result.body.OTPToken });
          const isChanged = await changePasscode();
          setIsLoading(false);
          if (isChanged) {
            navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_PIN_SUCCESS);
          }
  
        } catch (e: any) {
          setIsLoading(false);
          // console.tron.log(' OTP Exception', e.errorCode);
          if (e.errorCode === API.CONSTANTS.ERRORS.RESEND_OTP_FAILED) {
            dispatch(SetToast(t('authentication.messages.16'), 'success'));
          } else {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e as any), 'danger'));
          }
        }
      },
      [dispatch, loginMobile, loginPoiNumber, changePasscode, navigation, t]
    );
        
    return {
        onSubmit: onSubmit,
        isLoading: isLoading,
    }
}

export default useController;