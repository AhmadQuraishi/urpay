import i18n from 'src/i18next/i18n';
import {Util} from '.';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {I18nManager} from 'react-native';
import RNRestart from 'react-native-restart';
import moment from 'moment';
import type {CountryItem} from 'src/util/types.remote-config';
import {get} from 'lodash';
import {soundex, soundexArabic} from 'src/util/soundex';
import remoteConfig from './remoteConfig';
import {t} from 'i18next';

class LanuageUtil {
  #CountriesHash: Record<string, CountryItem>;

  normalizeArabic = (text) => {
    if (!text) {
      return '';
    }

    return text
      .normalize('NFC')
      .replace(/[\u0623\u0625\u0622\u0627\u0654\u0655]/g, 'ا')
      .replace(/[\u0649\u064A\u0626\u06CC]/g, 'ى')
      .replace(/[\u0647\u0629]/g, 'ه');
  };

  isRTL = () => {
    return I18nManager.isRTL;
  };

  getLang = (): 'ar' | 'en' => {
    return i18n.language === 'ar' ? 'ar' : 'en';
  };

  GetLanguageDirection(lang: string) {
    let dir = 'rtl';
    Util.RemoteConfig.getAvailableLanguages()?.map((language) => {
      if (language?.code === lang?.toLocaleLowerCase()) {
        dir = language.isRTL ? 'rtl' : 'ltr';
      }
    });

    return dir;
  }

  GetVariableTranslation({en, ar} = {}) {
    if (i18n.language === 'ar' && ar) {
      return ar;
    }
    return en || ar;
  }

  translate = (field, defaultText = null) => {
    try {
      return (
        field?.[i18n.language] ||
        field?.['en'] ||
        field?.['EN'] ||
        field?.['En'] ||
        defaultText
      );
    } catch (error) {}
    return '';
  };

  t = (key) => {
    if (!key || !i18n.exists(key)) {
      return key;
    }
    const translated = i18n.t(key, {returnObjects: true});
    return typeof translated === 'string' ? translated : key;
  };

  shouldRestartToChangeLanguage = (newLanguage) => {
    return true;
    // const newDirection = this.GetLanguageDirection(newLanguage);
    // let currLang = i18n.language;
    // const currDirection = this.GetLanguageDirection(currLang);

    // return newDirection !== currDirection
  };

  reset = (lang) => {
    Util.initializeLang(lang);
  };

  performChangeLanguage = async (lang) => {
    await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG, lang);

    if (!this.shouldRestartToChangeLanguage(lang)) {
      i18n.changeLanguage(lang).then(() => {
        this.reset(lang);
      });
    } else {
      const direction = this.GetLanguageDirection(lang);
      this.ChangeDirection(direction).then;
    }
  };

  async ChangeLanguage(lang, withAlert = true) {
    return new Promise((resolve, reject) => {
      try {
        let language = lang;
        const availableLocales = moment.locales(); // Get all available locales
        let isAailableLanguage = availableLocales.includes(lang); // Check if the locale exists

        if (!isAailableLanguage) {
          language = 'en';
        }

        if (this.shouldRestartToChangeLanguage(language) && withAlert)
          Util.Functions.Alert(
            i18n.t('general.changeLanguage'),
            i18n.t('general.messages.8'),
            '33',
            i18n.t('general.yes'),
            i18n.t('general.cancel'),
            async (id, isSuccess) => {
              if (isSuccess) {
                this.performChangeLanguage(language);
                resolve({success: true, restart: true});
              } else {
                resolve(false);
              }
            }
          );
        else {
          this.performChangeLanguage(language);
          resolve({success: true, restart: false});
        }
      } catch (e) {
        reject(e);
      }
    });
  }

  async ChangeDirection(direction) {
    // let deviceLanguage =
    //   Platform.OS === 'ios'
    //     ? NativeModules?.SettingsManager?.settings?.AppleLocale ||
    //       NativeModules?.SettingsManager?.settings?.AppleLanguages[0] //iOS 13
    //     : NativeModules?.I18nManager?.localeIdentifier;
    // deviceLanguage =
    //   deviceLanguage.slice(0, 2) === Util.Constants.LANGUAGES.AR
    //     ? Util.Constants.LANGUAGES.AR
    //     : Util.Constants.LANGUAGES.EN;
    if (direction === 'rtl') {
      await I18nManager.forceRTL(true);
      await I18nManager.allowRTL(true);
    } else {
      await I18nManager.forceRTL(false);
      await I18nManager.allowRTL(false);
    }
    RNRestart.Restart();
  }

  GetCountriesHash = (): Record<string, CountryItem> => {
    if (!this.#CountriesHash) {
      this.#CountriesHash = (Util.RemoteConfig.getCountriesList() || []).reduce(
        (acu, cur) => ({...acu, [cur.code]: cur}),
        {}
      );
    }
    return this.#CountriesHash || {};
  };

  GetCountryValue = (countryCode: string, defaultTo?: string) => {
    const map = this.GetCountriesHash();
    return i18n.exists(`Country.${countryCode}`)
      ? i18n.t(`Country.${countryCode}`)
      : map[countryCode]?.name_en || defaultTo;
  };

  SearchCountries = (
    term: string,
    list: object[],
    codeField: string = 'value',
    defaultField: string = 'label'
  ) => {
    if (!term) {
      return list;
    }
    const map = this.GetCountriesHash();
    const shouldNormalizeArabic = this.IsArabic(term);
    const normalizedTerm = shouldNormalizeArabic
      ? this.normalizeArabic(term).toLowerCase().trim()
      : term.toLowerCase().trim();

    if (!normalizedTerm) {
      return list;
    }
    return list.filter((item) => {
      const countryCode = item[codeField];
      const searchIn = [
        ...new Set([
          item[defaultField] as string,
          map[countryCode]?.name_en,
          map[countryCode]?.name_ar,
        ]),
      ].filter(Boolean);
      for (let name of searchIn) {
        const searchValue = shouldNormalizeArabic
          ? this.normalizeArabic(name)?.toLowerCase()
          : name?.toLowerCase();

        if (searchValue?.includes(normalizedTerm)) {
          return true;
        }
      }
      return false;
    });
  };

  IsArabic = (text: string): boolean => {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);
  };

  SearchCountry = (text: string, withSoundex: boolean = false) => {
    const searchText = text.toLowerCase().trim();
    const searchTextSoundex = this.IsArabic(searchText)
      ? soundexArabic(searchText)
      : soundex(searchText);

    if (!searchText) return null;

    return remoteConfig.getCountriesList().find((country) => {
      if (
        country.code.toLowerCase().includes(searchText) ||
        country.name_en.toLowerCase().includes(searchText) ||
        country.name_ar.toLowerCase().includes(searchText)
      ) {
        return country;
      }
      if (
        withSoundex &&
        (soundex(country.name_en.toLowerCase()).includes(searchTextSoundex) ||
          soundexArabic(country.name_ar.toLowerCase()).includes(
            searchTextSoundex
          ))
      ) {
        return country;
      }
    });
  };

  SearchItems<T extends Record<string, any>>(
    data: T[],
    query: string,
    langPaths: {en?: string; ar?: string; [lang: string]: string | undefined},
    extraPaths: string[] = [],
    withSoundex: boolean = true,
    supportTranslation: boolean = false
  ): T[] {
    if (!query) {
      return data;
    }

    const currentLang = i18n.language;

    const mergedPaths = new Set<string>();
    langPaths.en && mergedPaths.add(langPaths.en);
    langPaths.ar && mergedPaths.add(langPaths.ar);
    langPaths[currentLang] && mergedPaths.add(langPaths[currentLang]!);
    for (const path of extraPaths) {
      path && mergedPaths.add(path);
    }

    const normalizedQuery = query.trim().toLowerCase();
    let [querySoundEn, querySoundAr] = ['', ''];
    if (withSoundex) {
      querySoundEn = soundex(normalizedQuery);
      querySoundAr = soundexArabic(normalizedQuery);
    }

    const isArabic = this.IsArabic(query);

    return data.filter((item) => {
      for (const path of mergedPaths) {
        let value = get(item, path);
        if (supportTranslation) {
          value = t(item.label.key);
        }

        if (!value) {
          continue;
        }

        const lowerValue = String(value).toLowerCase();

        if (lowerValue.includes(normalizedQuery)) {
          return true;
        }
        if (
          isArabic &&
          querySoundAr &&
          soundexArabic(lowerValue).includes(querySoundAr)
        ) {
          return true;
        }

        if (
          !isArabic &&
          querySoundEn &&
          soundex(lowerValue).includes(querySoundEn)
        ) {
          return true;
        }

        // if (
        //   currentLang === 'ar' &&
        //   querySoundAr &&
        //   soundexArabic(lowerValue).includes(querySoundAr)
        // ) {
        //   return true;
        // }
      }
      return false;
    });
  }
}

export default new LanuageUtil();
