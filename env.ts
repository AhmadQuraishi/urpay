// @flow
import {
  ANDROID_STORE_APP_URL,
  APPLICATION_TIMOUT,
  BASE_URL_1,
  BASE_URL_2,
  BASE_URL_3,
  BASE_URL_5,
  CONTENT_API_MAX_LENGTH,
  FIREBASE_COLLECTION,
  FIREBASE_DOC_KEY,
  IOS_STORE_APP_URL,
  MAINTENANCE_MSG_DOC,
  MAINTENANCE_MSG_MODE,
  NGO_BASE_URL,
  PHRASE_ID,
  PHRASE_SECRET,
  RYADH_LATITUDE,
  RYADH_LONGTITUDE,
  SCANCARD,
  USER_LOCATION,
  X_CLIENT_ID,
  X_APIC_CLIENT_ID,
  FIREBASE_FUNCTIONS_URL,
  FIREBASE_QATTA_ICONS_COLLECTION,
  FIREBASE_QATTA_ICONS_DOC_KEY,
  FD_FIREBASE_COLLECTION,
  FD_FIREBASE_DOC,
  APP_THEME_FIREBASE_COLLECTION,
  APP_THEME_FIREBASE_DOC,
  ENVIRONMENT_VALUE,
  DMP_FB_FUNCTIONS_BANNER_URL,
  DMP_EGIFT_CARDS_FUNCTION_URL,
  BASE_URL_DMP,
  BASE_FIREBASE_STORAGE_URL,
  CTA_URL,
  SAMSUNG_SERVICE_ID,
  SAMSUNG_ISSUER_NAME,
  FIREBASE_START_UP_MARKETING_BANNER_MODAL_DOC_ID,
  NPM_TOKEN,
  X_HIVE_CLIENT_ID,
  X_HIVE_CLIENT_SECRETE,
  SURVEY_BASE_URL,
  FIREBASE_ERROR_COLLECTION,
  IS_VPN_AVAILABLE,
  BE_DB_PUBLIC_KEY,
  CARDS_PUBLIC_KEY,
  URPAY_MMKV_ID,
  URPAY_MMKV_ENCRYPTION_KEY,
  PUBLIC_KEY_HASHES,
  OFFERS_URL,
  RESPONSE_SIGNATURE_PUBLIC_KEY,
  KEYCLOAK_HOST,
} from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getBundleId} from 'react-native-device-info';
import {Util} from './src/util';

class Env {
  static ENVIRONMENTS = {};
  // static initialized = false;
  static activeEnv = ENVIRONMENT_VALUE; // cache current environment

  // === Default values from .env ===
  static environmentValue = ENVIRONMENT_VALUE;
  static BASE_URL_1 = BASE_URL_1;
  static BASE_URL_2 = BASE_URL_2;
  static BASE_URL_3 = BASE_URL_3;
  static BASE_URL_5 = BASE_URL_5;
  static X_CLIENT_ID = X_CLIENT_ID;
  static X_APIC_CLIENT_ID = X_APIC_CLIENT_ID;
  static APPLICATION_TIMOUT = parseFloat(APPLICATION_TIMOUT) * 60 * 1000;
  static ANDROID_STORE_APP_URL = ANDROID_STORE_APP_URL;
  static IOS_STORE_APP_URL = IOS_STORE_APP_URL;
  static CONTENT_API_MAX_LENGTH = parseInt(CONTENT_API_MAX_LENGTH);
  static SCANCARD = SCANCARD;
  static USER_LOCATION = USER_LOCATION;
  static PHRASE_ID = PHRASE_ID;
  static PHRASE_SECRET = PHRASE_SECRET;
  static NGO_BASE_URL = NGO_BASE_URL;
  static MAINTENANCE_MSG_MODE = MAINTENANCE_MSG_MODE;
  static MAINTENANCE_MSG_DOC = MAINTENANCE_MSG_DOC;
  static FIREBASE_COLLECTION = FIREBASE_COLLECTION;
  static FIREBASE_DOC_KEY = FIREBASE_DOC_KEY;
  static FIREBASE_FUNCTIONS_URL = FIREBASE_FUNCTIONS_URL;
  static FIREBASE_QATTA_ICONS_COLLECTION = FIREBASE_QATTA_ICONS_COLLECTION;
  static FIREBASE_QATTA_ICONS_DOC_KEY = FIREBASE_QATTA_ICONS_DOC_KEY;
  static FD_FIREBASE_COLLECTION = FD_FIREBASE_COLLECTION;
  static FD_FIREBASE_DOC = FD_FIREBASE_DOC;
  static APP_THEME_FIREBASE_COLLECTION = APP_THEME_FIREBASE_COLLECTION;
  static APP_THEME_FIREBASE_DOC = APP_THEME_FIREBASE_DOC;
  static DMP_FB_FUNCTIONS_BANNER_URL = DMP_FB_FUNCTIONS_BANNER_URL;
  static DMP_EGIFT_CARDS_FUNCTION_URL = DMP_EGIFT_CARDS_FUNCTION_URL;
  static BASE_URL_DMP = BASE_URL_DMP;
  static CTA_URL = CTA_URL;
  static BASE_FIREBASE_STORAGE_URL = BASE_FIREBASE_STORAGE_URL;
  static SAMSUNG_SERVICE_ID = SAMSUNG_SERVICE_ID;
  static SAMSUNG_ISSUER_NAME = SAMSUNG_ISSUER_NAME;
  static FIREBASE_START_UP_MARKETING_BANNER_MODAL_DOC_ID =
    FIREBASE_START_UP_MARKETING_BANNER_MODAL_DOC_ID;
  static NPM_TOKEN = NPM_TOKEN;
  static X_HIVE_CLIENT_ID = X_HIVE_CLIENT_ID;
  static X_HIVE_CLIENT_SECRETE = X_HIVE_CLIENT_SECRETE;
  static SURVEY_BASE_URL = SURVEY_BASE_URL;
  static FIREBASE_ERROR_COLLECTION = FIREBASE_ERROR_COLLECTION;
  static IS_VPN_AVAILABLE = IS_VPN_AVAILABLE;
  static BE_DB_PUBLIC_KEY = BE_DB_PUBLIC_KEY;
  static CARDS_PUBLIC_KEY = CARDS_PUBLIC_KEY;
  static URPAY_MMKV_ID = 'URPAY_MMKV_ID';
  static URPAY_MMKV_ENCRYPTION_KEY = 'URPAY_MMKV_ENCRYPTION_KEY';
  static PUBLIC_KEY_HASHES = PUBLIC_KEY_HASHES;
  static OFFERS_URL = OFFERS_URL;
  static KEYCLOAK_HOST = KEYCLOAK_HOST;
  static RESPONSE_SIGNATURE_PUBLIC_KEY =
    RESPONSE_SIGNATURE_PUBLIC_KEY ||
    '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAw5Tb4Xvpem6OZHyvMPuE\nS7dClMUpaEVRPSXhBS7wFWV2gfYqydB0YKGG+joDESz0xsi/zG3WCKUsR2LIKXcs\n89uzw+y51W2LwqJjfsIGmOaDaHJIDPacGxBdSU/5EXrkKVscOPGva8VoFEszTPgr\nU4gM7N7e/9815B7E2zRKZA4TIiaoEWF82ZkWKH9g8CDsi/YAsh7iGAJVvK7tUdua\nlQJ00kNmdaypbGCKE1whMPwP/Et7UIHUS6n4i/b+YiKKDFzlWwb9S7GtzpW70VTc\nHncaq5mhuDBYrAXapyrvzq4qoeMR2sIpNjyDPE4v+4reTBCpb1O7E3I8voZn4Vu/\nawIDAQAB\n-----END PUBLIC KEY-----';

  static async init(envs) {
    try {
      if (!this.isSITBundle()) return;

      const savedEnv = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.CURRENT_ENV
      );

      envs.forEach((envItem) => {
        this.ENVIRONMENTS[envItem.env] = envItem.variable;
      });

      if (savedEnv && this.ENVIRONMENTS[savedEnv]) {
        this.setEnvironment(savedEnv);
      }
    } catch (error) {}
  }

  static async getActiveEnv(): Promise<string> {
    const env =
      (await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.CURRENT_ENV
      )) || '';
    return env;
  }

  static isSITBundle(): boolean {
    return getBundleId().toLowerCase().includes('sit');
  }

  static async setEnvironment(envName) {
    try {
      const envValues = this.ENVIRONMENTS[envName];

      if (!envValues) throw new Error('Invalid environment');

      Object.entries(envValues).forEach(([key, value]) => {
        if (this.hasOwnProperty(key)) {
          this[key] = value;
        }
      });
      await AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.CURRENT_ENV,
        envName
      );
    } catch (error) {}
  }
}

export default Env;
