import * as React from 'react';
import { useNavigation } from '@react-navigation/core';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Util } from 'urpay/utils';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import remoteConfig from 'urpay/utils/remoteConfig';
import languageUtil from 'urpay/utils/languageUtil';
import { LanguageT } from 'urpay/utils/types.remote-config';
import { LabelTranslationType } from 'src/v2/components/atoms/text';

export const useController = () => {
  const userConsumerId = useSelector(getUserConsumerId);

  const dispatch = useDispatch();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [firstTimeOpen, setFirstTimeOpen] = React.useState<boolean>(true);

  const [applicationLanguage, setApplicationLanguage] =
    React.useState<LanguageT | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);

  const originApplicationLanguageRef = React.useRef<LanguageT | null>(null);
  const availableLanguagesRef = React.useRef<LanguageT[]>(
    remoteConfig.getAvailableLanguages()
  );

  React.useEffect(() => {
    const loadFirstTimeOpen = async () => {
      try {
        const result = await AsyncStorage.getItem(
          Util.Constants.ASYNC_STORAGE_KEYS.SHOW_LANGUAGE
        );
        setFirstTimeOpen(result === null);
      } catch (error) {
        setFirstTimeOpen(false);
      }
    };
    loadFirstTimeOpen();
  }, []);

  const loadCurrentLanguageSettings = async (setOrigin = true) => {
    try {
      const applicationLanguageCode =
        (await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG)) ||
        'en';

      const langs = availableLanguagesRef.current;
      for (let i = 0; i < langs.length; i++) {
        const language = langs[i];

        if (language.code === applicationLanguageCode) {
          if (setOrigin) {
            originApplicationLanguageRef.current = language;
          }
          setApplicationLanguage(language);
        }
      }
    } catch (e) {}
  };

  const radioOptions = React.useMemo(() => {
    return availableLanguagesRef.current.map((language) => ({
      value: language.code.toString(),
      label: language.name as LabelTranslationType,
      avatar: {
        imageName: language.iconUrl,
        size: 'small' as const,
        sourceType: 'image' as const,
      },
    }));
  }, []);

  React.useEffect(() => {
    loadCurrentLanguageSettings(!firstTimeOpen);
  }, [firstTimeOpen]);

  const goBack = React.useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const canSave =
    applicationLanguage?.code !== originApplicationLanguageRef.current?.code;

  const changeLanguage = React.useCallback(() => {
    if (
      applicationLanguage?.code !== originApplicationLanguageRef?.current?.code
    ) {
      changeAppLanguage();
    }
  }, [applicationLanguage]);

  const changeAppLanguage = async () => {
    try {
      setLoading(true);
      const result: any = await languageUtil.ChangeLanguage(
        applicationLanguage?.code
      );
      const success = result?.success;
      const restart = result?.restart;
      await AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.SHOW_LANGUAGE,
        'false'
      );
      if (success) {
        if (restart) {
          // App will restart via languageUtil.ChangeDirection → RNRestart
          return;
        }
        await loadCurrentLanguageSettings();
        dispatch(SetToast(`${t('profile.messages.25')}`, 'success'));
        goBack();
      }
    } catch (e) {
      // no-op
    } finally {
      setLoading(false);
    }
  };

  const handleValueChange = React.useCallback((value: string) => {
    const selectedLanguage = availableLanguagesRef.current?.find(
      (lang) => lang.code.toString() === value
    );
    if (selectedLanguage) {
      setApplicationLanguage(selectedLanguage);
    }
  }, []);

  return {
    loading,
    handleValueChange,
    radioOptions,
    applicationLanguage,
    userConsumerId,
    goBack,
    changeLanguage,
    canSave,
    firstTimeOpen,
  };
};
