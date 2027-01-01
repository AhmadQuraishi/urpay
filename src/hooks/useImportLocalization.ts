// @flow
import React from 'react';
import 'moment/locale/ar';
import 'moment/locale/bn';
import 'moment/locale/bn';
import 'moment/locale/hi';
import 'moment/locale/id';
import 'moment/locale/ml';
import 'moment/locale/si';
import 'moment/locale/ur';
import 'moment/locale/tr';
import 'moment/locale/zh-cn';
import 'moment/locale/tl-ph';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';
import {I18nManager, NativeModules, Platform} from 'react-native';
import API from '../api';
import {initializeLang as initiateLang} from '../i18next/i18n';
import languageUtil from 'urpay/utils/languageUtil';

const UseInitializeLocals = () => {
  const [loadedLang, setLoadedLang] = React.useState(false);

  React.useEffect(() => {
    Util.Functions.fetchRemoteConfig()?.then(() => {
      initializeLang();
    });
  }, []);

  const initializeLang = async () => {
    let lang = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.LANG
    );
    // TODO: enhance to be for dynamic language
    if (
      ![
        Util.Constants.LANGUAGES.AR,
        Util.Constants.LANGUAGES.BN,
        Util.Constants.LANGUAGES.EN,
        Util.Constants.LANGUAGES.HI,
        Util.Constants.LANGUAGES.ID,
        Util.Constants.LANGUAGES.ML,
        Util.Constants.LANGUAGES.SI,
        Util.Constants.LANGUAGES.TL,
        Util.Constants.LANGUAGES.UR,
        Util.Constants.LANGUAGES.ZH,
        Util.Constants.LANGUAGES.TR,
      ].includes(lang)
    ) {
      let deviceLanguage =
        Platform.OS === 'ios'
          ? NativeModules?.SettingsManager?.settings?.AppleLocale ||
            NativeModules?.SettingsManager?.settings?.AppleLanguages[0] //iOS 13
          : NativeModules?.I18nManager?.localeIdentifier;
      const deviceLanguageName = deviceLanguage
        ? deviceLanguage?.slice(0, 2)
        : '';

      await AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.LANG,
        deviceLanguageName
      );
      lang =
        deviceLanguageName === Util.Constants.LANGUAGES.AR
          ? Util.Constants.LANGUAGES.AR
          : Util.Constants.LANGUAGES.EN;
    }

    initiateLang(lang || 'en', () => {
      Util.initializeLang(lang);
      setLoadedLang(true);
    });

    API.setHeaderData({lang: lang?.toUpperCase()});
    if (
      I18nManager.isRTL === true &&
      languageUtil.GetLanguageDirection(lang) === 'ltr'
    ) {
      languageUtil.ChangeLanguage(Util.Constants.LANGUAGES.EN, false).then;
    }

    if (
      I18nManager.isRTL === false &&
      languageUtil.GetLanguageDirection(lang) === 'rtl'
    ) {
      languageUtil.ChangeLanguage(lang, false).then;
    }
  };

  return [loadedLang];
};

export default UseInitializeLocals;
