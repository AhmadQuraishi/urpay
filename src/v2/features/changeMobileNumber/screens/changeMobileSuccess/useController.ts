import {useCallback} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {PublicRoutes as PBL_Routes} from 'src/v2/routes/RoutesList';
import {
  LOGIN_STATUS,
  SetToast,
  SetIsTabsShowing,
  SetLoginProcessDataAction,
} from 'src/redux/redux.actions';
import API from 'urpay/api';
import {getUniqueIdSync} from 'react-native-device-info';
import {Util} from 'urpay/utils';
import {setSessionId} from 'urpay/utils/fhp';
import {
  getIsDefault,
  getLoginStatus,
  getUserTierDetails,
  getPoiNumber,
  getIsKid,
  getUserConsumerId,
} from 'src/redux/redux.selectors';
import {useAuthController} from 'src/v2/hooks/useAuthController';

export const useChangeMobileSuccessController = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {navigationAction} = useAuthController();

  const tierDetails = useSelector(getUserTierDetails);
  const LoginStatus = useSelector(getLoginStatus);
  const isDefault = useSelector(getIsDefault);
  const loginPoiNumber = useSelector(getPoiNumber);
  const userConsumerId = useSelector(getUserConsumerId);
  const userTierDetails = useSelector(getUserTierDetails);
  const isKid = useSelector(getIsKid);

  const LoginStatusIsKid = isKid || tierDetails?.code === 'PARENT';
  const defaultTier = tierDetails?.code === 'DEFAULT';

  const removeDevice = useCallback(async () => {
    try {
      const response = await API.API_Calls.Authentication.removeDevice({
        poiNumber: loginPoiNumber,
        removalType: 'TRUSTED',
        deviceId: getUniqueIdSync(),
      });

      if (response.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
        );
        return;
      }

      dispatch(SetToast(t('profile.messages.2'), 'success'));
      await removeAsync();
    } catch (e: any) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
    }
  }, [dispatch, loginPoiNumber, t]);

  const removeAsync = useCallback(async () => {
    await Util.SharedProcess.Logout();
    try {
      const isFhpEnabled = Util.RemoteConfig.isFhpEnabled();
      if (isFhpEnabled) {
        setSessionId('', (e) => console.error('getRemoteValueFHP:', e));
      }
    } catch (e) {
      console.error('getRemoteValue-logout-fhp', e);
    }
    dispatch(SetToast(t('general.messages.22'), 'success'));
  }, [dispatch, t]);

  const goHome = useCallback(async () => {
    console.log('SetLoginProcessDataAction>>');

    if (
      LoginStatus === LOGIN_STATUS.USER_LOGGED_IN &&
      tierDetails?.code === 'FAMILY'
    ) {
      dispatch(SetIsTabsShowing(true));
      navigation.navigate('Profile');
    } else if (
      isDefault &&
      LoginStatus === LOGIN_STATUS.DEVICE_NOT_REGISTERED
    ) {
      await removeDevice();
    } else if (isDefault && LoginStatus !== LOGIN_STATUS.USER_LOGGED_IN) {
      await navigationAction(userConsumerId);
    } else if (LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
      await Util.SharedProcess.SessionLogout(navigation);
    } else {
      dispatch(
        SetLoginProcessDataAction({
          isChangeMobile: false,
        })
      );
      navigation.navigate(PBL_Routes.AUTHENTICATION.LANDING_AUTHENTICATION);
    }
  }, [
    LoginStatus,
    tierDetails?.code,
    isDefault,
    dispatch,
    navigation,
    removeDevice,
    navigationAction,
    userConsumerId,
  ]);

  const getSuccessDescription = useCallback(() => {
    if (LoginStatusIsKid || userTierDetails.code === 'FAMILY') {
      return 'FamilyW.NumberUp.Description';
    } else if (userTierDetails.code === 'DEFAULT') {
      return 'Login.UpdateNumber.Success';
    } else {
      return 'LoginNafathjVerify.Success.Des';
    }
  }, [LoginStatusIsKid, userTierDetails.code]);

  return {
    goHome,
    getSuccessDescription,
  };
};
