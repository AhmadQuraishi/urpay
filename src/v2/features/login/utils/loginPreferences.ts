import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUniqueIdSync } from 'react-native-device-info';
import i18n from 'src/i18next/i18n';
import { SetToast } from 'src/redux/redux.actions/setToast';
import API from 'urpay/api';
import { Util } from 'urpay/utils';
import AppContext from 'urpay/utils/AppContext';
import { PublicRoutes } from 'src/v2/routes/RoutesList';

interface IRemoveDeviceParams {
  dispatch: any;
  incorrectPasscodeCounterRef: any;
  tooltip?: any;
  loginPoiNumber?: any;
  navigation?: any;
}

export const removeDevice = async ({
  dispatch,
  incorrectPasscodeCounterRef,
  tooltip,
  loginPoiNumber,
  navigation,
}: IRemoveDeviceParams) => {
  try {
    let poi = AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true);
    const response = await API.API_Calls.Authentication.removeDevice({
      poiNumber: poi || loginPoiNumber,
      removalType: 'TRUSTED',
      deviceId: getUniqueIdSync(),
    });
    if (response.withError === true) {
      dispatch(
        SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
      );
      return;
    }
    dispatch(SetToast(i18n.t('profile.messages.2'), 'success'));
    await removeAsync({
      dispatch,
      incorrectPasscodeCounterRef,
      navigation,
    });
  } catch (e: any) {
    removeAsync({
      dispatch,
      incorrectPasscodeCounterRef,
      tooltip,
      navigation,
    } as any);
    dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
  }
};
export const removeAsync = async ({
  dispatch,
  incorrectPasscodeCounterRef,
  navigation,
}) => {
  try {
    await Util.SharedProcess.Logout();
    !incorrectPasscodeCounterRef?.current &&
      dispatch(SetToast(i18n.t('general.messages.22'), 'success'));
    navigation?.navigate(PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION);
  } catch (e) {
    console.log('checking==>', e);
  }
};

export const checkPasscodeFlow = async ({
  e,
  incorrectPasscodeCounterRef,
  setShowDisclimar,
  dispatch,
}) => {
  if (e.errorCode === 'E700012' || e.errorCode === 'E700073') {
    e.errorCode === 'E700073'
      ? (incorrectPasscodeCounterRef.current = 2)
      : incorrectPasscodeCounterRef.current++;
    setShowDisclimar(true);
  } else if (e.errorCode === Util.Constants.NOTIFICATION_ERRORS.REMOVE_DEVICD) {
    // incorrectPasscodeCounterRef.current++;
    const tooltip = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.TOOLTIP
    );
    removeDevice({
      dispatch,
      incorrectPasscodeCounterRef,
      tooltip,
    });
    AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.CHECK_NOTIFICATION,
      JSON.stringify(e)
    );
  }
};
