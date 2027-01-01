import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';

import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {crashlyticsRecordError, Util} from 'urpay/utils';
import _ from 'lodash';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserAllowQRCodePaymentBeforeLogin,
  getUserConsumerId,
  getUserProfilePicPath,
  getUserShowName,
  getUserShowProfilePic,
} from 'urpay/redux/redux.selectors';
import remoteConfig from 'urpay/utils/remoteConfig';
import languageUtil from 'urpay/utils/languageUtil';
import {TAB_NOTIFICATION, TAB_APPLICATION} from './constants';

export const useController = () => {
  const userConsumerId = useSelector(getUserConsumerId);
  const userShowName = useSelector(getUserShowName);
  const userShowProfilePic = useSelector(getUserShowProfilePic);
  const userProfilePicPath = useSelector(getUserProfilePicPath);
  const allowQRCodePaymentBeforeLogin = useSelector(
    getUserAllowQRCodePaymentBeforeLogin
  );

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const [applicationLanguage, setApplicationLanguage] = React.useState(null);
  const [notificationLanguage, setNotificationLanguage] = React.useState(null);
  const [selectedTab, setSelectedTab] = React.useState(TAB_APPLICATION);
  const [loading, setLoading] = React.useState(false);

  const originApplicationLanguageRef = React.useRef();
  const originNotificationLanguageRef = React.useRef();
  const availableLanguagesRef = React.useRef(
    remoteConfig.getAvailableLanguages()
  );

  const loadCurrentLanguageSettings = async () => {
    try {
      const applicationLanguageCode =
        (await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG)) ||
        'en';

      const storedLang = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_LANG
      );

      const notificationLanguageCode =
        storedLang || (applicationLanguageCode.includes('ar') ? 'ar' : 'en');

      const langs = availableLanguagesRef.current;
      for (let i = 0; i < langs.length; i++) {
        const language = langs[i];

        if (language.code === applicationLanguageCode) {
          originApplicationLanguageRef.current = language;
          setApplicationLanguage(language);
        }

        if (language.code === notificationLanguageCode) {
          originNotificationLanguageRef.current = language;
          setNotificationLanguage(language);
        }
      }
    } catch (e) {}
  };

  React.useEffect(() => {
    loadCurrentLanguageSettings();
  }, []);

  const options = React.useMemo(() => {
    return [t('Application.Tab'), t('Notification.Tab')];
  }, []);

  const go = React.useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const changeTab = React.useCallback(
    (index) => {
      if (selectedTab != index) {
        setSelectedTab(index);
      }
    },
    [selectedTab]
  );

  const canSave =
    notificationLanguage?.code == originNotificationLanguageRef.current?.code &&
    applicationLanguage?.code == originApplicationLanguageRef.current?.code;

  const currentLanguage = React.useMemo(() => {
    return selectedTab === TAB_APPLICATION
      ? originApplicationLanguageRef.current
      : originNotificationLanguageRef.current;
  }, [
    selectedTab,
    originApplicationLanguageRef.current,
    originNotificationLanguageRef.current,
  ]);

  const displayLanguages = React.useMemo(() => {
    return availableLanguagesRef.current?.filter?.((language) => {
      try {
        if (userConsumerId && language.code === currentLanguage.code) {
          return false;
        }

        if (selectedTab === TAB_NOTIFICATION) {
          return language.isNotification;
        }

        return true;
      } catch (error) {
        crashlyticsRecordError(error, 'language');
      }

      return false;
    });
  }, [selectedTab, currentLanguage, userConsumerId]);

  const changeLanguage = React.useCallback(() => {
    if (
      notificationLanguage?.code !==
      originNotificationLanguageRef?.current?.code
    ) {
      changeNotificationLanguage().then(() => {
        if (
          applicationLanguage?.code !==
          originApplicationLanguageRef?.current?.code
        ) {
          changeAppLanguage();
        } else {
          navigation.navigate('Settings');
        }
      });
    } else if (
      applicationLanguage?.code !== originApplicationLanguageRef?.current?.code
    ) {
      changeAppLanguage();
    }
  }, [notificationLanguage, applicationLanguage]);

  const changeAppLanguage = async () => {
    setLoading(true);
    languageUtil
      .ChangeLanguage(applicationLanguage?.code)
      .then(({success, restart}) => {
        setLoading(false);
        if (success && !restart) {
          loadCurrentLanguageSettings();
          setTimeout(() => {
            dispatch(SetToast(`${t('profile.messages.25')}`, 'success'));
            go();
          }, 10);
        }
      })
      .catch((e) => {
        setLoading(false);
      });
  };

  const changeNotificationLanguage = () => {
    setLoading(true);
    return new Promise(async (resolve, reject) => {
      try {
        const response = await API.API_Calls.ConsumerMng.updateProfileSettings({
          consumerId: userConsumerId,
          showProfilePicture: userShowProfilePic,
          showName: userShowName,
          preferredLanguage: notificationLanguage?.code?.toUpperCase(),
          profilePicture: userProfilePicPath, //imageObj?.imagePath,
          allowPushNotifications: true,
          allowQRPaymentBeforeLogin: allowQRCodePaymentBeforeLogin,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          reject();
          return;
        }

        await Util.SharedProcess.GetConsumerDetails(userConsumerId);
        await AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_LANG,
          notificationLanguage?.code
        );

        dispatch(SetToast(`${t('profile.messages.22')}`, 'success'));
        resolve();
      } catch (error) {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        reject();
      } finally {
        setLoading(false);
      }
    });
  };

  const onPress = React.useCallback((language, tabIndex) => {
    if (tabIndex === TAB_APPLICATION) {
      setApplicationLanguage(language);
    } else if (tabIndex === TAB_NOTIFICATION) {
      setNotificationLanguage(language);
    }
  }, []);

  return {
    loading,
    onPress,
    displayLanguages,
    currentLanguage,
    userConsumerId,
    selectedTab,
    changeTab,
    options,
    go,
    applicationLanguage,
    notificationLanguage,
    t,
    changeLanguage,
    canSave,
  };
};
