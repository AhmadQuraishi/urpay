// @flow

import {Dispatch, SetStateAction, useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {getLoginPasscode, getUserConsumerId} from 'urpay/redux/redux.selectors';
import {t} from 'i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';

interface IBiometricsModal extends IModalController {
  enableBio: () => Promise<void>;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isSupported: boolean;
  isOpen: boolean;
}

export const useController = (): IBiometricsModal => {
  const dispatch = useDispatch();

  const userConsumerId = useSelector(getUserConsumerId);
  const loginPassCode = useSelector(getLoginPasscode);
  const [canOpen, setCanOpen] = useState(false);
  const [isFaceIdSupported, setIsFaceIdSupported] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const isSupported = isFaceIdSupported && Util.Functions.IsIOS();

  const getFirstTime = useCallback(async () => {
    const isFirstTime = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.HIDE_BIOMETRIC_MODAL
    );
    if (isFirstTime === null) {
      setCanOpen(true);
      const isEnabled = await Util.Functions.IsFaceIdSupported();
      setIsFaceIdSupported(isEnabled);
    }
  }, []);

  const enableBio = useCallback(async () => {
    try {
      await Util.Functions.EnabledBio(userConsumerId, loginPassCode);
      dispatch(SetToast(t('dashboard.success'), 'success'));
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), e));
    } finally {
      setIsOpen(false);
    }
  }, []);

  const loadData = async () => {
    return await getFirstTime();
  };

  const canShow = () => {
    return canOpen;
  };

  const show = () => {
    setIsOpen(true);
    AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.HIDE_BIOMETRIC_MODAL,
      '1'
    );
  };

  return {
    loadData,
    canShow,
    show,
    enableBio,
    setIsOpen,
    isSupported,
    isOpen,
  };
};
