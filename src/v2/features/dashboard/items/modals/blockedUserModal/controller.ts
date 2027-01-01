// @flow

import {useCallback, useState} from 'react';
import {Linking, Platform} from 'react-native';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {getUniqueIdSync} from 'react-native-device-info';
import {t} from 'i18next';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';
import AppContext from 'urpay/utils/AppContext';

interface IBlockedUserModal extends IModalController {
  isOpen: boolean;
  callNumber: () => void;
  logout: () => Promise<void>;
}
export const useController = (): IBlockedUserModal => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const [isOpen, setIsOpen] = useState(false);

  const removeAsync = useCallback(async () => {
    await Util.SharedProcess.Logout();
    dispatch(SetToast(t('general.messages.22'), 'success'));
    navigation.navigate('Registration');
  }, []);

  const logout = useCallback(async () => {
    try {
      let poi = AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true);
      const response = await API.API_Calls.Authentication.removeDevice({
        poiNumber: poi,
        deviceId: getUniqueIdSync(),
        removalType: 'TRUSTED',
      });

      if (response.withError) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
        );
        return;
      }
    } catch (e: any) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
    } finally {
      await removeAsync();
    }
  }, []);

  const callNumber = useCallback(() => {
    setIsOpen(false);

    const number = '8001000081';
    const phoneNumber =
      Platform.OS === 'android' ? `tel:${number}` : `telprompt:${number}`;

    Linking.canOpenURL(phoneNumber)
      .then((supported) => {
        if (!supported) {
          dispatch(SetToast('Phone number is not available', 'warning'));
        } else {
          return Linking.openURL(phoneNumber);
        }
      })
      .catch(console.error);
  }, []);

  const loadData = async () => {};

  const canShow = () => true;

  const show = () => setIsOpen(true);

  return {
    isOpen,
    callNumber,
    logout,
    loadData,
    canShow,
    show,
  };
};
