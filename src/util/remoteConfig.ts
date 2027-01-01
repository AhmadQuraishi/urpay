import {
  getRemoteConfig,
  getValue,
  getNumber,
} from '@react-native-firebase/remote-config';
import {
  AutoTopupConfig,
  CardsConfigT,
  CashOutConfig,
  CountryItem,
  hiveConfig,
  IGeneralConfig,
  LanguageT,
  PremiumConfigT,
  PremiumConfigV2T,
  SadadConfigT,
  SPayConfig,
  TakafulMotorUrls,
  ThemeConfig,
  TopUpSuggestionsConfig,
  AdvanceSalaryUrls,
  TakafulMotorConfig,
  TakafulTravelConfig,
  VCashConfigT,
} from 'src/util/types.remote-config';
import languageUtil from './languageUtil';

import { Util } from '.';
import AppContext from './AppContext';
import {GiftGallaryType} from 'src/v2/features/gift/apis/types';
import {CardsConfigT as CardsConfigV2T} from 'src/v2/features/cards/types';
import {DEFAULT_LOOKUP_RESPONSE_MAPPING} from 'src/v2/features/transfers/components/beneficiaryFormFields/constants';

const remoteConfigInstance = getRemoteConfig();
class RemoteConfig {
  constructor() {}

  isFoundationDay() {
    return (
      getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.IS_FOUNDATION_DAY_ENABLED
      ).asBoolean() || false
    );
  }

  isMadaCardEnabled() {
    return (
      getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.IS_MADA_ENABLED
      ).asBoolean() || false
    );
  }

  isFhpEnabled() {
    return (
      getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.IS_FHP_ENABLED
      ).asBoolean() || false
    );
  }

  isEidHoliday() {
    return (
      getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.IS_EID_HOLIDAY
      ).asBoolean() || false
    );
  }

  getPaymentTimeout() {
    return (
      getNumber(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.PAYMENT_TIMEOUT_MS
      ) || 25000
    );
  }

  isBranchIOEnabled() {
    return (
      getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.BRANCH_IO_ENABLED
      ).asBoolean() || false
    );
  }

  getMarketplaceConfig() {
    const _config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.MARKETPLACE_CONFIG
    ).asString();
    if (_config) {
      try {
        return JSON.parse(_config);
      } catch {
        return null;
      }
    }
    return null;
  }

  getGeneralTimeout() {
    return (
      getNumber(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.CONNECTION_TIMEOUT_MS
      ) || 10000
    );
  }

  getIVRTimeInMins() {
    return (
      getNumber(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.IVR_TIMEOUT_IN_MINS
      ) || 10
    );
  }

  getMaxOpenedTicket() {
    return getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS
        .SUPPORT_TICKET_MAX_CONCURRENT_LIMIT
    ).asNumber();
  }

  getOfferCategories() {
    return getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.OFFERS_CATEGORIES
    ).asString();
  }

  getLoginSlogan() {
    return getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SLOGAN
    ).asString();
  }

  getFeatureFlags() {
    let allFeatureFlags = {};
    const featureFlags = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.FEATURES_FLAG
    ).asString();

    if (featureFlags) {
      allFeatureFlags = JSON.parse(featureFlags);
    }

    return allFeatureFlags;
  }

  getMokafaaDashboardDuration() {
    return (
      getNumber(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.MOKAFAA_DASHBOARD_DURATION
      ) || 1500
    );
  }

  getReactQueryConfig() {
    let config = { enabled: true, staleTimeInMiute: 2 };
    const reactQueryConfigString = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.REACT_QUERY_CONFIG
    ).asString();

    if (reactQueryConfigString) {
      config = JSON.parse(reactQueryConfigString);
    }
    return config;
  }

  getJobCategory() {
    let jobCategory = {};
    const response = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.JOB_CATEGORY
    ).asString();

    if (response) {
      jobCategory = JSON.parse(response);
    }

    return languageUtil.translate(jobCategory);
  }

  getReferalProvider() {
    return getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.REFERAL_PROVIDER
    ).asString();
  }

  deepLinkingMap() {
    return getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.DEEP_LINK_MAP
    );
  }

  getRegexConfig() {
    const response = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.REGEX_CONFIG
    ).asString();
    if (response) {
      return JSON.parse(response);
    }
    return {};
  }

  getSplashConfig() {
    let config = null;
    const splashConfigString = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SPLASH_CONFIG
    ).asString();

    if (splashConfigString) {
      config = JSON.parse(splashConfigString);
    }
    return config;
  }

  getCardsConfig(): CardsConfigT {
    const images = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.CARDS_CONFIG
    ).asString();

    try {
      return JSON.parse(images);
    } catch (error) {
      return {};
    }
  }

  getCardsConfigV2(): CardsConfigV2T {
    const images = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.CARDS_CONFIG_V2
    ).asString();
    try {
      return JSON.parse(images);
    } catch (error) {
      return {};
    }
  }

  getSadadConfig(): SadadConfigT {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SADAD_CONFIG
    ).asString();

    try {
      return JSON.parse(config);
    } catch (error) {
      return {};
    }
  }

  getPremiumConfig(): PremiumConfigT | {} {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.PREMIUM_CONFIG
    ).asString();

    try {
      return config ? JSON.parse(config) : {};
    } catch (error) {
      return {};
    }
  }

  getPremiumConfigV2(): PremiumConfigV2T {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.PREMIUM_CONFIGV2
    ).asString();

    try {
      return config ? JSON.parse(config) : {};
    } catch (error) {
      return {};
    }
  }

  getAvailableLanguages(): LanguageT[] {
    try {
      let languages = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.AVAILABLE_LANGUAGES
      ).asString();
      if (languages?.length > 0) {
        AppContext.put('availableLanguages', languages, true);
        return JSON.parse(languages);
      } else {
        languages = AppContext.get('availableLanguages', true);
        if (languages) {
          return languages;
        }
      }
    } catch (error) {
      console.log('checking==>error', error);
    }

    return [
      {
        code: 'ar',
        name: 'عربي',
        iconUrl:
          'https://firebasestorage.googleapis.com/v0/b/urpay-np101.appspot.com/o/languages%2FSA.png?alt=media&token=06dabb31-1d78-4ec3-b9cc-8b698e9c74e5',
        isRTL: true,
        isNotification: true,
      },
      {
        code: 'en',
        name: 'English',
        iconUrl:
          'https://firebasestorage.googleapis.com/v0/b/urpay-np101.appspot.com/o/languages%2Fus.png?alt=media&token=3192a2f1-4427-46d8-b1e2-75a3158dcc28',
        isRTL: false,
        isNotification: true,
      },
      {
        code: 'ur',
        name: 'اردو',
        iconUrl:
          'https://firebasestorage.googleapis.com/v0/b/urpay-np101.appspot.com/o/languages%2Fpk.png?alt=media&token=811c0532-dee4-473b-b7ae-2bba4b0fa5f9',
        isRTL: true,
        isNotification: false,
      },
      {
        code: 'hi',
        name: 'हिन्दी',
        iconUrl:
          'https://firebasestorage.googleapis.com/v0/b/urpay-np101.appspot.com/o/languages%2Fin.png?alt=media&token=df1346cf-7405-44ef-b2d8-ae55457bf376',
        isRTL: false,
        isNotification: false,
      },
    ];
  }

  getSSLPinningConfig(notify = true) {
    try {
      const KEY = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SSL_PINNING_CONFIG;
      let config = getValue(remoteConfigInstance, KEY).asString();

      if (config?.length > 0) {
        config = JSON.parse(config);
        AppContext.put(KEY, config, true, notify);
      }
      const storedConfig = AppContext.get(KEY, true);

      if (storedConfig) {
        return storedConfig;
      }
    } catch (error) {
      console.log(error);
    }

    return { enabled: true, publicKeyHashes: [] };
  }

  getThirtyMinGameLocation() {
    try {
      const KEY = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GAME_WALK_30_MIN;
      const config = getValue(remoteConfigInstance, KEY).asString();
      return config ? JSON.parse(config) : {};
    } catch (e) {
      console.log(e);
    }
  }

  getGameContainerConfig() {
    try {
      // Get active game config key from general config
      const generalConfig = this.getGeneralConfig();
      const activeGameConfig = generalConfig?.game?.activeGameConfig;

      const KEY =
        activeGameConfig ||
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GAME_CONTAINER_CONFIG;
      const config = getValue(remoteConfigInstance, KEY).asString();
      return config ? JSON.parse(config) : {};
    } catch (e) {
      console.log(e);
    }
  }

  getMappedCacheKeys() {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.MAPPED_CACHE_KEYS
    ).asString();
    try {
      return config ? JSON.parse(config) : {};
    } catch (e) {
      return {};
    }
  }

  getAutoTopupConfig(): AutoTopupConfig | {} {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.AUTO_TOPUP_CONFIG
    ).asString();
    try {
      return config ? JSON.parse(config) : {};
    } catch (e) {
      return {};
    }
  }

  getCashOutConfig(): CashOutConfig | {} {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.CASH_OUT_CONFIG
    ).asString();
    try {
      return config ? JSON.parse(config) : {};
    } catch (e) {
      return {};
    }
  }

  getSPayConfig(): SPayConfig {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SPAY_CONFIG
    ).asString();
    try {
      return config ? JSON.parse(config) : {};
    } catch (e) {
      return {};
    }
  }

  getHiveConfig(): hiveConfig {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.HIVE_CONFIG
    ).asString();
    try {
      return config ? JSON.parse(config) : {};
    } catch (e) {
      return {};
    }
  }

  getOtpTimeoutInSec() {
    return (
      getNumber(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.OTP_TIMEOUT_IN_SEC
      ) || 120
    );
  }

  getThemeConfig() {
    try {
      const config = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.THEME_CONFIG
      ).asString();
      const jsonConfig: ThemeConfig = config ? JSON.parse(config) : {};
      return jsonConfig;
    } catch (e) {
      return null;
    }
  }

  async getValidationBanners() {
    return getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.VALIDATION_BANNERS
    ).asString();
  }

  getEidFiter2025Config() {
    try {
      const config = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.EID_AL_FITR_GAME_2025
      ).asString();
      const jsonConfig = config ? JSON.parse(config) : {};
      return jsonConfig;
    } catch (e) {
      return null;
    }
  }

  getTopUpAmountSuggestions(removePlus = true) {
    try {
      const config = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.TOP_UP_SUGGESTIONS
      ).asString();
      const jsonConfig: TopUpSuggestionsConfig = config
        ? JSON.parse(config)
        : {};
      if (removePlus && jsonConfig?.topupSuggestions?.length > 0) {
        return {
          topupSuggestions: jsonConfig?.topupSuggestions?.map((amount) =>
            amount.replace('+', '')
          ),
        };
      }
      return jsonConfig;
    } catch (e) {
      return null;
    }
  }

  getCountriesList = (): CountryItem[] => {
    try {
      const json = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.COUNTRIES_LIST
      ).asString();
      return json ? JSON.parse(json) : [];
    } catch (e) {
      return [];
    }
  };

  getTakafulMotorUrls(): string {
    const generalConfigStr = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GENERAL_CONFIG
    ).asString();

    const generalConfig = JSON.parse(generalConfigStr);
    const takafulMotorUrls: TakafulMotorUrls = generalConfig.takafulMotorUrls;

    return languageUtil.translate(takafulMotorUrls);
  }

  getGeneralConfig(): IGeneralConfig {
    const generalConfigStr = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GENERAL_CONFIG
    ).asString();
    const generalConfig = JSON.parse(generalConfigStr);
    return generalConfig;
  }

  getTakafulMotorConfig(): TakafulMotorConfig {
    try {
      const config = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.TAKAFUL_MOTOR_CONFIG
      ).asString();
      return JSON.parse(config);
    } catch (e) {
      return {};
    }
  }

  getTakafulTravelConfig(): TakafulTravelConfig {
    try {
      const config = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.TAKAFUL_TRAVEL_CONFIG
      ).asString();
      return JSON.parse(config);
    } catch (e) {
      return {};
    }
  }

  getInternationalBeneficiaryValidationConfig() {
    const intConfig = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS
        .INTERNATIONAL_BENEFICIARY_VALIDATION
    ).asString();
    return JSON.parse(intConfig);
  }

  getGlobalWalletsConfig() {
    try {
      const json = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GLOBAL_WALLETS_CONFIG
      ).asString();

      if (!json) {
        return [];
      }

      const parsed = JSON.parse(json);

      if (Array.isArray(parsed)) {
        return parsed;
      }

      if (Array.isArray(parsed?.globalWalletsConfig)) {
        return parsed.globalWalletsConfig;
      }

      if (Array.isArray(parsed?.walletsConfiguration)) {
        return parsed.walletsConfiguration;
      }

      return [];
    } catch (e) {
      return [];
    }
  }

  getEnvironmentsConfig(): Record<string, unknown> {
    try {
      const envsEncrypt = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.ENVIRONMENTS_ENCRYPT
      ).asString();
      if (!envsEncrypt) {
        return {};
      }
      const environments = JSON.parse(
        Util.Functions.cryptoDecryption(envsEncrypt)
      );
      return environments.envs ?? {};
    } catch (error) {
      console.log('getEnvironmentsConfig error:', error);
      return {};
    }
  }

  getScreenEventMapping(): Record<string, string> {
    const config = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SCREEN_EVENT_MAPPING
    ).asString();
    try {
      return config ? JSON.parse(config) : {};
    } catch (e) {
      return {};
    }
  }
  getARGameConfig() {
    return {};
    // try {
    //   const config = getValue(
    //     remoteConfigInstance,
    //     Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.AR_GAME_CONFIG
    //   ).asString();

    //   const generalConfig = JSON.parse(config);
    //   return generalConfig;
    // } catch (e) {
    //   return {};
    // }
  }

  getGiftGallaryConfig(): GiftGallaryType[] | null {
    try {
      const config = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GIFTS_GALLERY
      ).asString();
      const jsonConfig = config ? JSON.parse(config) : {};
      return jsonConfig;
    } catch (e) {
      return null;
    }
  }

  // This is a temporary solution and will need further enhancement. The architectural improvements
  // will be handled by Mostafa, as this approach was initially introduced by him.
  // BEFORE (temporary MG receive-agent — `isMoneyGramBeneficiaryReceiveAgentIdEnabled`)
  /**
   * This is a temporary solution and will need further enhancement. The architectural improvements
   * will be handled by Mostafa, as this approach was initially introduced by him.
   * When true, international add-beneficiary (v2) resolves MoneyGram receive agent id via API
   * before validate/create. Default off until set in Firebase. See confirmation useController header.
   */
  isMoneyGramBeneficiaryReceiveAgentIdEnabled(): boolean {
    try {
      return (
        getValue(
          remoteConfigInstance,
          Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS
            .MG_BENEFICIARY_RECEIVE_AGENT_ID_ENABLED
        ).asBoolean() || false
      );
    } catch {
      return false;
    }
  }
  // This is a temporary solution and will need further enhancement. The architectural improvements
  // will be handled by Mostafa, as this approach was initially introduced by him.
  // AFTER (temporary MG receive-agent — `isMoneyGramBeneficiaryReceiveAgentIdEnabled`)
  getAdvanceSalaryUrls(): string {
    const generalConfigStr = getValue(
      remoteConfigInstance,
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GENERAL_CONFIG
    ).asString();
    const generalConfig = JSON.parse(generalConfigStr);
    const advanceSalaryUrls: AdvanceSalaryUrls =
      generalConfig.emkan.termsAndConditions.advanceSalary;

    return languageUtil.translate(advanceSalaryUrls);
  }

  getGamesCenterConfig() {
    try {
      const config = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.GAMES_CENTER,
      ).asString();

      console.log(' ~ :: H_123 :: ~ ', config);
      const generalConfig = JSON.parse(config);
      return generalConfig;
    } catch (e) {
      return {};
    }
  }

  getGameByConfigKey(configKey: string) {
    try {
      const config = getValue(remoteConfigInstance, configKey).asString();

      const generalConfig = JSON.parse(config);
      return generalConfig;
    } catch (e) {
      return {};
    }
  }

  getInternationalTransferConfig = () => {
    try {
      const json = getValue(remoteConfigInstance,
          Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS
            .INTERNATIONAL_TRANSFER_CONFIG,
        )
        .asString();
      return json ? JSON.parse(json) : null;
    } catch (e) {
      return null;
    }
  };

  getLookupResponseMapping = () => {
    try {
      return (
        this.getInternationalTransferConfig()?.lookupResponseMapping ||
        DEFAULT_LOOKUP_RESPONSE_MAPPING
      );
    } catch (e) {
      return DEFAULT_LOOKUP_RESPONSE_MAPPING;
    }
  };


  getVCashConfig(): VCashConfigT {
    try {
      const json = getValue(
        remoteConfigInstance,
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.V_CASH_CONFIG
      ).asString();

      return JSON.parse(json) as VCashConfigT;
    } catch (error) {
      console.warn('Unable to read vCash configuration');
      return {};
    }
  }

   getCardsDashboardConfig() {
    try {
      const generalConfig = this.getGeneralConfig();
      const timerDuration = generalConfig?.cardsDashboard?.detailsModalTimerInSec;
      return timerDuration || 120;
    } catch (e) {
      console.log(e);
    }
  }
  // Enabled unless remote config explicitly sets isXResponseSignatureEnabled to false.
  isXResponseSignatureEnabled(): boolean {
    try {
      return this.getGeneralConfig()?.isXResponseSignatureEnabled;
    } catch (e) {
      return false;
    }
  }
}

export default new RemoteConfig();
