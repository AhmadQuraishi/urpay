import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import ChainedBackend from 'i18next-chained-backend';

import TranslationENJSON from './en.json';
import TranslationARJSON from './ar.json';
import TranslationURJSON from './ur.json';
import TranslationHIJSON from './hi.json';
import TranslationBNJSON from './bn.json';
import TranslationIDJSON from './id.json';
import TranslationMLJSON from './ml.json';
import TranslationSIJSON from './si.json';
import TranslationTLJSON from './tl.json';
import TranslationZHJSON from './zh.json';
import TranslationTRJSON from './tr.json';

import {
  getRemoteConfig,
  getValue,
} from '@react-native-firebase/remote-config';
import { Util } from 'urpay/utils';
import axios from 'axios';
import { mmkvStorage } from '../hooks/mmkv';

const TRANSLATION_CACHE_KEY = 'translation_cache';

const resources = {
  //TODO: to enhance the code language
  en: {
    translation: TranslationENJSON,
  },
  ar: {
    translation: TranslationARJSON,
  },
  ur: {
    translation: TranslationURJSON,
  },
  hi: {
    translation: TranslationHIJSON,
  },
  bn: {
    translation: TranslationBNJSON,
  },
  id: {
    translation: TranslationIDJSON,
  },
  ml: {
    translation: TranslationMLJSON,
  },
  si: {
    translation: TranslationSIJSON,
  },
  tl: {
    translation: TranslationTLJSON,
  },
  zh: {
    translation: TranslationZHJSON,
  },
  tr: {
    translation: TranslationTRJSON,
  },
};

const requestTranslation = async (languageCode) => {
  try {
    const remoteConfigInstance = getRemoteConfig();
    const availableLanguages = getValue(
      remoteConfigInstance,
      'availabeLanguages'
    ).asString();

    if (availableLanguages?.length <= 0) {
      throw new Error('Available languages not found in remote config');
    }
    const languageConfig = JSON.parse(availableLanguages).find(
      (language) => language.code === languageCode
    );

    if (!languageConfig?.downloadUrl) {
      throw new Error(`Language ${languageCode} not found in remote config`);
    }
    const { downloadUrl, lastUpdated } = languageConfig;
    const cachedTranslationStr = mmkvStorage.getString(TRANSLATION_CACHE_KEY);

    const cachedTranslation = cachedTranslationStr
      ? JSON.parse(cachedTranslationStr)
      : null;

    if (
      cachedTranslation?.languageCode === languageCode &&
      cachedTranslation?.updatedAt === lastUpdated
    ) {
      return cachedTranslation.json;
    }

    const response = await axios.get(downloadUrl, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    mmkvStorage.set(
      TRANSLATION_CACHE_KEY,
      JSON.stringify({
        json: response.data,
        languageCode,
        updatedAt: lastUpdated,
      })
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

const backendFirebase = resourcesToBackend((language, namespace, callback) => {
  requestTranslation(language)
    .then((remoteResources) => {
      callback(null, remoteResources);
    })
    .catch((remoteError) => {
      callback(remoteError, null);
    });
});

const backendFallback = resourcesToBackend(resources);

export function initializeLang(lang = 'en', cb, customResources) {
  i18n
    .use(ChainedBackend)
    .use(initReactI18next) // passes i18n down to react-i18next
    .init(
      {
        backend: {
          backends: [backendFirebase, backendFallback],
        },

        lng: lang ? lang : 'en',
        // fallbackLng: lang,
        fallbackLng:'en',
        debug: false,
        compatibilityJSON: 'v3',
        interpolation: {
          escapeValue: false, // react already safes from xss
        },
      },
      cb
    );
}

export default i18n;
