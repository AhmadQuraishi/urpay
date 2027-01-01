// @flow

import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  useCallback,
  useRef,
  useState,
} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {setNotificationAlert, SetToast} from 'urpay/redux/redux.actions';
import {
  getUserAllowQRCodePaymentBeforeLogin,
  getUserConsumerId,
  getUserProfilePicPath,
  getUserShowName,
  getUserShowProfilePic,
} from 'urpay/redux/redux.selectors';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';

interface INotificationModal extends IModalController {
  modalRef: MutableRefObject<undefined>;
  isOpen: boolean;
  isSelectLang: string;
  setIsSelectLang: Dispatch<SetStateAction<string>>;
  enableNotification: () => Promise<void>;
}

const useController = (): INotificationModal => {
  const dispatch = useDispatch();
  const modalRef = useRef<any>();
  const consumerId = useSelector(getUserConsumerId);
  const showProfilePic = useSelector(getUserShowProfilePic);
  const showName = useSelector(getUserShowName);
  const profilePicPath = useSelector(getUserProfilePicPath);
  const allowQRCodePaymentBeforeLogin = useSelector(
    getUserAllowQRCodePaymentBeforeLogin
  );
  const [isSelectLang, setIsSelectLang] = useState('en');
  const [isCanShow, setIsCanShow] = useState(false);
  const [isNotificationAllowed, setIsNotificationAllowed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleNotificationAccess = useCallback(async () => {
    await Util.Functions.CheckNotificationPermission(true).then(
      ({enabled, isFirstTime}) => {
        if (enabled && !isFirstTime) {
          setIsNotificationAllowed(true);
          setIsCanShow(true);
          dispatch(
            setNotificationAlert({
              isNotificationAlertShowing: false,
              isNotificationAllowed: true,
            })
          );
          Util.Functions.ReadNotificationMessages();
        }

        if (!enabled) {
          dispatch(
            setNotificationAlert({
              isNotificationAlertShowing: true,
              isNotificationAllowed: false,
            })
          );
        }
      }
    );
  }, []);

  const enableNotification = useCallback(async () => {
    if (!isNotificationAllowed) {
      await handleNotificationAccess();
    }

    if (isSelectLang) {
      modalRef.current?.close();

      try {
        await API.API_Calls.ConsumerMng.updateProfileSettings({
          action: 'UPDATE_SETTINGS',
          showBalance: true,
          consumerId: consumerId,
          showProfilePicture: showProfilePic,
          showName: showName,
          preferredLanguage: isSelectLang?.toUpperCase(),
          profilePicture: profilePicPath,
          allowPushNotifications: true,
          allowQRPaymentBeforeLogin: allowQRCodePaymentBeforeLogin,
        });

        await Util.SharedProcess.GetConsumerDetails(consumerId);
        await AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_LANG,
          isSelectLang.toLowerCase()
        );
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    }
  }, [
    isSelectLang.toLowerCase(),
    dispatch,
    consumerId,
    showProfilePic,
    profilePicPath,
    allowQRCodePaymentBeforeLogin,
  ]);

  const loadData = async () => {
    const isFirstTime = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.HIDE_NOTIFICATION_MODAL
    );

    if (isFirstTime === null) {
      return handleNotificationAccess();
    }
  };
  const canShow = () => {
    return isCanShow;
  };
  const show = () => {
    modalRef?.current?.open();
    AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.HIDE_NOTIFICATION_MODAL,
      '1'
    );

    setIsOpen(true);
  };

  return {
    modalRef,
    isSelectLang,
    setIsSelectLang,
    enableNotification,
    loadData,
    canShow,
    show,
    isOpen,
  };
};

export default useController;
