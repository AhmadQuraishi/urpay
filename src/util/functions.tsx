import React from 'react';
import {
  Alert as ReactAlert,
  Alert,
  Animated,
  DeviceEventEmitter,
  Dimensions,
  LayoutAnimation as LayoutAnim,
  Linking,
  NativeModules,
  Platform,
  Share as ReactShare,
} from 'react-native';
import moment from 'moment';
// import NfcManager, {NfcEvents} from 'react-native-nfc-manager';
import Keychain from 'react-native-keychain';
import CryptoJS from 'react-native-crypto-js';
import {sha256} from 'react-native-sha256';
import {RSA} from 'react-native-rsa-native';
import PushNotification from 'react-native-push-notification';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {getDistance} from 'geolib';
import Geolocation from 'react-native-geolocation-service';
import InAppReview from 'react-native-in-app-review';
import RNFetchBlob from 'react-native-blob-util';
import {
  getRemoteConfig,
  setConfigSettings,
  setDefaults,
  fetchAndActivate,
  getValue as getRemoteValue,
} from '@react-native-firebase/remote-config';
import remoteConfigUtil from './remoteConfig';
import uuid from 'react-native-uuid';
import RNFS from 'react-native-fs';
import RNShare, {ShareOptions} from 'react-native-share';
import {
  getMessaging,
  onMessage,
  requestPermission,
  setBackgroundMessageHandler,
  AuthorizationStatus,
} from '@react-native-firebase/messaging';
import Permissions from 'react-native-permissions';

import {RootReducer} from '../../App';
import Constants from './constants';
import i18n from '../i18next/i18n';
import Icon from '../components/Icons';
import {
  ModalRoutes,
  PrivateRoutes,
  PrivateRoutes as PRV_Routes,
} from '../routes/RoutesList';
import {PrivateRoutes as PRv2 } from 'src/v2/routes/RoutesList'
import _ from 'lodash';
import Env from '../../env';
import {SurveyTemplate} from '../api/survey.types';
import {GetTransactionListData as GetTxnLstsData} from './FUNC/TransactionListData';
import {GetTransactionDetailsData as GetTxnDtsData} from './FUNC/TransactionDetailsData';
import {GetTxnType as GetTransactionType} from './FUNC/TransactionType';
import type {TransactionDetailsType} from './types';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {LOGIN_STATUS, SetToast} from 'urpay/redux/redux.actions';
import type {ContactsListType, ReducerTypes} from 'urpay/redux/types';
import AppContext, {USER_PRE_LOGIN_DETAILS} from './AppContext';
import {CONTACTS_PERMISSION} from './permission';
import MarketPlaceRoutesList from 'src/features/marketplace/routes/RoutesList';
import languageUtil from './languageUtil';
import {handleWalletsManualPN} from 'src/util/notificationUtils';
// Imported from the leaf constants module rather than the feature barrel: the
// barrel pulls in the chat screens, which import this file back.
import {
  URPAY_CHAT_PUSH_ACTION,
  URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE,
} from 'src/features/urpayContactsChat/constants';
import {useTheme} from 'src/Theme/useTheme';
import {
  deleteStoredThemes,
  getAppStyle,
  initTheme,
  shouldRefreshTheme,
} from 'src/Theme/util';
import {QATTA_ROUTES} from 'src/features/Qatta/constants';

export class Functions {
  notificationHandler;
  notificationBackgroundHandler;
  navigation: any;

  constructor() {}

  isSpecialPriceValid(fromDate, toDate) {
    const currentDate = moment();
    const validFromDate = fromDate ? moment(fromDate) : null;
    const validToDate = toDate ? moment(toDate) : null;

    if (!validToDate) {
      return validFromDate && currentDate.isSameOrAfter(validFromDate);
    }

    return (
      validFromDate &&
      validToDate &&
      currentDate.isBetween(validFromDate, validToDate, undefined, '[]')
    );
  }

  calculatePrice(specialFromDate, specialToDate, specialPriceStr, priceStr) {
    const price = parseFloat(priceStr);
    const specialPrice = parseFloat(specialPriceStr);
    let finalPrice = price;
    let discount;

    const hasSpecialFromDate =
      specialFromDate !== null && specialFromDate !== undefined;
    const hasSpecialToDate =
      specialToDate !== null && specialToDate !== undefined;
    const isPriceValid = !isNaN(price);
    const isSpecialPriceValid = !isNaN(specialPrice);

    const isWithinValidPeriod = hasSpecialFromDate
      ? this.isSpecialPriceValid(specialFromDate, specialToDate)
      : hasSpecialToDate
        ? this.isSpecialPriceValid(moment(), specialToDate)
        : true;

    if (
      isSpecialPriceValid &&
      isWithinValidPeriod &&
      (specialPrice < price || !isPriceValid)
    ) {
      finalPrice = specialPrice;
      discount = isPriceValid ? price : undefined;
    }

    if (isSpecialPriceValid && specialPrice > price) {
      finalPrice = price;
    }

    return {finalPrice, discount};
  }

  setNavigation(nav) {
    this.navigation = nav ?? AppContext.getNavigationRef();
  }

  FontSize(size: number) {
    const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} =
      Dimensions.get('window');

    // based on iphone 5s's scale
    const scale = SCREEN_WIDTH / 400;

    const newSize = (size + 10) * scale;
    if (Platform.OS === 'ios') {
      return Math.round(newSize);
    } else {
      return Math.round(newSize) - 0;
    }
  }

  GetDeviceDimensions(): any {
    const width = Dimensions.get('window').width;
    const height = Dimensions.get('window').height;
    return {width, height};
  }

  NewDateFormat(date) {
    return date;
  }

  HexToRgb(hex: string): string | null {
    // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
    var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, function (m, r, g, b) {
      return r + r + g + g + b + b;
    });

    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(
          result[3],
          16
        )}`
      : null;
  }

  MoneyFormat(
    amount: number,
    decimalCount?: number = 2,
    decimal?: string = '.',
    thousands?: string = ','
  ): string {
    try {
      decimalCount = Math.abs(decimalCount);
      decimalCount = isNaN(decimalCount) ? 2 : decimalCount;

      const negativeSign = amount < 0 ? '-' : '';

      let i = parseInt(
        (amount = Math.abs(Number(amount) || 0).toFixed(decimalCount))
      ).toString();
      let j = i.length > 3 ? i.length % 3 : 0;

      return (
        negativeSign +
        (j ? i.substr(0, j) + thousands : '') +
        i.substr(j).replace(/(\d{3})(?=\d)/g, '$1' + thousands) +
        (decimalCount
          ? decimal +
            Math.abs(amount - i)
              .toFixed(decimalCount)
              .slice(2)
          : '')
      );
    } catch (e) {
      return 'false';
    }
  }

  GetIDType(ID: string): any {
    switch (ID?.substring(0, 1)) {
      case '1':
        return Constants.POI_TYPES.NATION_ID;
      case '2':
        return Constants.POI_TYPES.IQAMA;
      case '3':
        return Constants.POI_TYPES.Border_Number;
      case '4':
        return Constants.POI_TYPES.Border_Number;
      case '5':
        return Constants.POI_TYPES.Border_Number;
      case '6':
        return Constants.POI_TYPES.Border_Number;
    }
  }

  getKeychainOptions() {
    var options = {
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
      accessible: Keychain.ACCESSIBLE.ALWAYS,
      service: 'com.urpay.login',
      username: 'urpay',
    };

    if (this.IsIOS() === false) {
      options['storage'] = Keychain.STORAGE_TYPE.RSA;
    }

    return options;
  }

  async BioAuthentication(options: any): any {
    try {
      const keychainOptions = this.getKeychainOptions();
      const cred: any = await Keychain.getGenericPassword(keychainOptions);

      if (cred?.password?.length === 4) {
        return Promise.resolve(cred);
      } else {
        return Promise.resolve(null);
      }
    } catch (e: any) {
      this.Logging(e, 'error');
      return Promise.resolve(null);
    }
  }

  GetValue(value: string): string {
    if (value) {
      return value;
    } else {
      return '';
    }
  }

  /**
   * Check if the device is supporting any of biometric authentications
   * @returns {Promise<boolean>}
   * @constructor
   */
  async IsDeviceSupportBio(): boolean {
    return new Promise(async (resolve) => {
      try {
        const result: any = await Keychain.getSupportedBiometryType();
        const supportedList = [
          Keychain.BIOMETRY_TYPE.FINGERPRINT,
          Keychain.BIOMETRY_TYPE.TOUCH_ID,
          Keychain.BIOMETRY_TYPE.FACE_ID,
        ];
        resolve(supportedList.indexOf(result) > -1);
      } catch (e) {
        resolve(false);
      }
    });
  }

  /**
   * Check if the device is supporting any of biometric authentications
   * @returns {Promise<boolean>}
   * @constructor
   */
  async IsFaceIdSupported(): Promise<boolean> {
    return new Promise(async (resolve) => {
      try {
        const result = await Keychain.getSupportedBiometryType();
        resolve(result === Keychain.BIOMETRY_TYPE.FACE_ID);
      } catch (e) {
        resolve(false);
      }
    });
  }

  /**
   * Store keys and values to use in login using biometric
   * @param username
   * @param password
   * @returns {Promise<unknown>}
   * @constructor
   */
  async EnabledBio(username, password) {
    try {
      const isBioSupported = await this.IsDeviceSupportBio();

      if (!isBioSupported) {
        console.log('Device does not support biometric authentication');
        return;
      }

      if (!password || !username) {
        console.error(
          'EnabledBio missing username or password',
          username,
          password
        );
        return;
      }

      // const options = {
      //   accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
      //   accessible: Keychain.ACCESSIBLE.ALWAYS,
      //   service: "com.urpay.biometric",
      //   username: AppContext.get(USER_PRE_LOGIN_DETAILS)?.mobile
      // };

      const options = this.getKeychainOptions();

      await Keychain.setGenericPassword(username, password, options);
      await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO, 'true');
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ResetBio() {
    try {
      const success = await Keychain.resetGenericPassword();
      await AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.BIO,
        'false'
      );
      return Promise.resolve(success);
    } catch (e) {
      console.error('Error', e);
      return Promise.resolve();
    }
  }

  // GeneratePaymentPayload(
  //   amt: number,
  //   trackId: string,
  //   responseURL?: string,
  //   errorURL?: string
  // ) {
  //   // TODO:Remove this function check with Emad
  //   const PAYMENT_GW_PASS = this.cryptoDecryption(
  //     Util.Constants.PAYMENT_GW_PASS
  //   );
  //   const PAYMENT_GW_KEY = this.cryptoDecryption(Util.Constants.PAYMENT_GW_KEY);
  //   const PAYMENT_GW_IV = this.cryptoDecryption(Util.Constants.PAYMENT_GW_IV);
  //   const PAYMENT_GW_TRNS_ID = this.cryptoDecryption(
  //     Util.Constants.PAYMENT_GW_TRNS_ID
  //   );
  //   const payload = JSON.stringify([
  //     {
  //       amt: this.MoneyFormat(amt).toString(),
  //       action: '1',
  //       password: PAYMENT_GW_PASS,
  //       id: PAYMENT_GW_TRNS_ID,
  //       currencyCode: '682',
  //       trackId: trackId.toString(),
  //       udf1: 'udf1text',
  //       udf2: 'udf2text',
  //       udf3: 'udf3text',
  //       udf4: 'udf4text',
  //       udf5: 'udf5text',
  //       responseURL: 'http://34.254.168.73:17080/PGW/Success',
  //       errorURL: 'http://34.254.168.73:17080/PGW/Fail',
  //     },
  //   ]);
  //   const key = CryptoJS.enc.Utf8.parse(PAYMENT_GW_KEY);
  //   const iv = CryptoJS.enc.Utf8.parse(PAYMENT_GW_IV);
  //   let encrypted = CryptoJS.AES.encrypt(payload, key, {iv: iv});
  //   encrypted = CryptoJS.enc.Hex.stringify(encrypted.ciphertext);
  //   return encrypted;
  // }

  GenerateRandomKey(length: number = 16): {key: string; base64Key: string} {
    const randomChars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += randomChars.charAt(
        Math.floor(Math.random() * randomChars.length)
      );
    }

    const x = CryptoJS.enc.Utf8.parse(result);
    const base64Key = CryptoJS.enc.Base64.stringify(x);
    return {key: result, base64Key: base64Key};
  }

  Base64Converter(value: string) {
    const x = CryptoJS.enc.Utf8.parse(value);
    return CryptoJS.enc.Base64.stringify(x);
  }

  Logging(text: string, type: 'log' | 'info' | 'error' = 'log') {
    switch (type) {
      case 'log':
        console.log(text);
        break;
      case 'info':
        console.info(text);
        break;
      case 'error':
        console.error(text);
        break;
      default:
        console.log(text);
    }
  }

  HashPassword: any = (password): any => {
    return new Promise((resolve, reject) => {
      sha256(password)
        .then((hash) => {
          resolve(hash.toUpperCase());
        })
        .catch((e) => {
          reject(e);
        });
    });
  };
  cryptoDecryption(decryptInfo: string) {
    const general = remoteConfigUtil.getGeneralConfig();
    const alreadyAdded = general?.alreadyAdded;
    const bytes = CryptoJS.AES.decrypt(decryptInfo, alreadyAdded);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return decrypted;
  }

  DecryptCardInformation(
    encryptedInfo: string,
    key: string,
    isHex: boolean
  ): string {
    const AESConfig = {
      iv: CryptoJS.enc.Hex.parse('0000000000000000'),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    };
    // Parse the Base64 key
    const base64Key = CryptoJS.enc.Base64.parse(key);
    // Decrypt the ciphertext
    let decryptedBytes;
    if (isHex) {
      // Parse the encrypted info as Hex
      const encryptedCipherText = CryptoJS.enc.Hex.parse(encryptedInfo);
      // Decrypt the Hex ciphertext
      decryptedBytes = CryptoJS.AES.decrypt(
        {ciphertext: encryptedCipherText},
        base64Key,
        AESConfig
      );
    } else {
      const utf8Key = CryptoJS.enc.Utf8.parse(key);
      decryptedBytes = CryptoJS.AES.decrypt(encryptedInfo, utf8Key, AESConfig);
    }
    // Convert the decrypted result to a UTF-8 string
    return decryptedBytes.toString(CryptoJS.enc.Utf8);
  }

  AESEncryption(text: string, key: string, toHex: boolean): string {
    const base64Key = CryptoJS.enc.Base64.parse(key);
    const encrypt = CryptoJS.AES.encrypt(text, base64Key, {
      iv: CryptoJS.enc.Hex.parse('0000000000000000'),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    // Return encrypted text in Hex or Base64
    if (toHex) {
      return encrypt.ciphertext.toString(CryptoJS.enc.Hex);
    } else {
      return encrypt.toString(); // Default is Base64 encoded
    }
  }

  RSAEncryption(text: string, action?: 'cardsEncryption'): any {
    return new Promise(async (resolve, reject) => {
      try {
        let encryption;
        switch (action) {
          case 'cardsEncryption':
            const CARDS_PUBLIC_KEY = this.cryptoDecryption(
              Constants.CARDS_PUBLIC_KEY
            );
            encryption = await RSA.encrypt(text, CARDS_PUBLIC_KEY);
            encryption = encryption.replace(/(\r\n|\n|\r)/gm, '');
            break;
          default:
            const BE_DB_PUBLIC_KEY = this.cryptoDecryption(
              Constants.BE_DB_PUBLIC_KEY
            );
            encryption = await RSA.encrypt(text, BE_DB_PUBLIC_KEY);
            encryption = encryption.replace(/(\r\n|\n|\r)/gm, '');
        }
        resolve(encryption);
      } catch (e) {
        reject(e);
      }
    });
  }

  /**
   * convert gregorian year to hijri year
   * @param gregorianYear
   * @returns {number}
   */
  GetHijriYearFromGregorian(gregorianYear) {
    return Math.round((gregorianYear - 622) * (33 / 32));
  }

  /**
   * Get months list
   */
  GetMothsList() {
    return new Array(12).fill(0).map((x, index) => {
      return {label: ('0' + (index + 1)).slice(-2), value: index + 1};
    });
  }

  /**
   * Get months list
   */
  GetDaysList() {
    return new Array(31).fill(0).map((x, index) => {
      return {label: ('0' + (index + 1)).slice(-2), value: index + 1};
    });
  }

  /**
   * Get list of year.
   * @param type
   * @param length
   * @returns {Array<{label, value}>}
   */
  GetYearsList(
    type: 'gregorian' | 'hijri' = 'gregorian',
    length: number = 100
  ): Array<{label: string; value: number}> {
    //get current gregorian date
    const gregorian = parseInt(new Date().getFullYear());

    if (type === 'hijri') {
      //convert gregorian to hijri
      const currentYear = this.GetHijriYearFromGregorian(gregorian);
      return new Array(length).fill(0).map((x, index) => ({
        label: (currentYear - index).toString(),
        value: currentYear - index,
      }));
    } else {
      return new Array(length).fill(0).map((x, index) => ({
        label: (gregorian - index).toString(),
        value: gregorian - index,
      }));
    }
  }

  Alert(
    header: string,
    message: string,
    id: string | number,
    successButtText: string,
    failureButtText: string,
    action: (id: any, isSuccess: boolean) => void
  ) {
    const buttons: Array<{text: string; onPress?: () => void}> = [];
    if (failureButtText) {
      buttons.push({
        text: failureButtText,
        onPress: action.bind(this, id, false),
      });
    }
    if (successButtText) {
      buttons.push({
        text: successButtText,
        onPress: action.bind(this, id, true),
      });
    }
    ReactAlert.alert(header, message, buttons, {cancelable: false});
  }

  /**
   * validate id.
   * 1 - Saudi
   * 2 - Iqama
   * 4 - Border Code - for Hajj tair
   * -1 - invalid
   * @param id
   * @param isLogin
   * @returns {number|string}
   * @constructor
   */
  ValidateSaudiID(id: string, isLogin: boolean) {
    const validPOIs = ['1', '2', '3', '4', '5', '6'];
    if (!id) {
      return -1;
    }
    id = id.trim();
    if (isNaN(parseInt(id))) {
      return -1;
    }
    if (id.length !== 10) {
      return -1;
    }
    var type = id.substr(0, 1);
    if (!validPOIs.includes(type)) {
      return -1;
    }
    if (validPOIs?.slice(2, 6)?.includes(type?.toString())) {
      return type;
    } else {
      var sum = 0;
      for (var i = 0; i < 10; i++) {
        if (i % 2 === 0) {
          var ZFOdd = String('00' + String(Number(id.substr(i, 1)) * 2)).slice(
            -2
          );
          sum += Number(ZFOdd.substr(0, 1)) + Number(ZFOdd.substr(1, 1));
        } else {
          sum += Number(id.substr(i, 1));
        }
      }
      return sum % 10 !== 0 ? -1 : type;
    }
  }

  ValidateMobile(number, country: 'SA' = 'SA') {
    const isNumber = !isNaN(number) && !isNaN(parseFloat(number));
    if (isNumber) {
      const mobileReg = new RegExp('^05[0-9]{8}$');
      return mobileReg.test(number);
    } else {
      return false;
    }
  }

  DateTimeFormat(
    date,
    withTime: boolean = false,
    isRelative: boolean = false,
    lng: 'en' | 'ar' = 'en',
    withDot: boolean = false
  ) {
    if (withTime === false) {
      if (lng === 'ar') {
        moment.locale('en');
        if (withDot) {
          return moment(date).format('DD.MM.YYYY');
        }
        return moment(date).format('YYYY/MM/DD');
      } else {
        moment.locale('en');
        if (withDot) {
          return moment(date).format('DD.MM.YYYY');
        }
        return moment(date).format('DD/MM/YYYY');
      }
    } else {
      if (lng === 'ar') {
        moment.locale('en');
        if (withDot) {
          return moment(date).format('DD.MM.YYYY');
        }
        return moment(date).format('YYYY/MM/DD');
      } else {
        moment.locale('en');
        return moment(date).format('MMM DD YYYY  hh:mm A');
      }
    }
  }

  GetCreditCardType(cardNumber: string): string {
    const visaReg = new RegExp('^4[0-9*]{6,}$');
    const masterReg = new RegExp('^[52][0-9*]{6,}$');

    const isVisa = visaReg.test(cardNumber);
    const isMaster = masterReg.test(cardNumber);

    const isMada = Constants.MADA_BIN.indexOf(cardNumber?.substring(0, 6)) > -1;

    //we have to check mada first because MADA is subset of VISA & MASTER
    if (isMada) {
      return Constants.CREDIT_CARD_TYPES.MADA;
    }
    if (isVisa) {
      return Constants.CREDIT_CARD_TYPES.VISA;
    }
    if (isMaster) {
      return Constants.CREDIT_CARD_TYPES.MASTER;
    }
    return '';
  }

  CalculateFees(data: {
    category: string;
    txnAmt: number;
    percentage?: number;
    feeAmt: number;
    vatAmt: number;
  }): {total: number; fee: number} {
    if (data.category === Constants.FEES_CATEGORIES.FIXED) {
      return {
        total:
          parseFloat(data.txnAmt) +
          parseFloat(data.feeAmt) +
          parseFloat(data.vatAmt),
        fee: data.feeAmt,
      };
    } else {
      //percentage
      const feeAmt =
        parseFloat(data.txnAmt) * (parseFloat(data.percentage) / 100);
      return {
        total: parseFloat(data.txnAmt) + feeAmt + parseFloat(data.vatAmt),
        fee: feeAmt,
      };
    }
  }

  Fil(list) {
    return _.filter(list, (x) => {
      return x.value !== 'ISR';
    });
  }

  NumToHex(n) {
    let hex = (1 * n).toString(16).toUpperCase();
    if (hex.length % 2 == 0) {
      return hex;
    }
    return '0' + hex;
  }

  CalculateCRC(hexstring, invert) {
    // 16-bit Cyclic Redundancy Check.
    // The optional 2nd argument should
    // be set to true if you need little-endian
    // output.
    let crcTable = [
      0x0000, 0x1021, 0x2042, 0x3063, 0x4084, 0x50a5, 0x60c6, 0x70e7, 0x8108,
      0x9129, 0xa14a, 0xb16b, 0xc18c, 0xd1ad, 0xe1ce, 0xf1ef, 0x1231, 0x0210,
      0x3273, 0x2252, 0x52b5, 0x4294, 0x72f7, 0x62d6, 0x9339, 0x8318, 0xb37b,
      0xa35a, 0xd3bd, 0xc39c, 0xf3ff, 0xe3de, 0x2462, 0x3443, 0x0420, 0x1401,
      0x64e6, 0x74c7, 0x44a4, 0x5485, 0xa56a, 0xb54b, 0x8528, 0x9509, 0xe5ee,
      0xf5cf, 0xc5ac, 0xd58d, 0x3653, 0x2672, 0x1611, 0x0630, 0x76d7, 0x66f6,
      0x5695, 0x46b4, 0xb75b, 0xa77a, 0x9719, 0x8738, 0xf7df, 0xe7fe, 0xd79d,
      0xc7bc, 0x48c4, 0x58e5, 0x6886, 0x78a7, 0x0840, 0x1861, 0x2802, 0x3823,
      0xc9cc, 0xd9ed, 0xe98e, 0xf9af, 0x8948, 0x9969, 0xa90a, 0xb92b, 0x5af5,
      0x4ad4, 0x7ab7, 0x6a96, 0x1a71, 0x0a50, 0x3a33, 0x2a12, 0xdbfd, 0xcbdc,
      0xfbbf, 0xeb9e, 0x9b79, 0x8b58, 0xbb3b, 0xab1a, 0x6ca6, 0x7c87, 0x4ce4,
      0x5cc5, 0x2c22, 0x3c03, 0x0c60, 0x1c41, 0xedae, 0xfd8f, 0xcdec, 0xddcd,
      0xad2a, 0xbd0b, 0x8d68, 0x9d49, 0x7e97, 0x6eb6, 0x5ed5, 0x4ef4, 0x3e13,
      0x2e32, 0x1e51, 0x0e70, 0xff9f, 0xefbe, 0xdfdd, 0xcffc, 0xbf1b, 0xaf3a,
      0x9f59, 0x8f78, 0x9188, 0x81a9, 0xb1ca, 0xa1eb, 0xd10c, 0xc12d, 0xf14e,
      0xe16f, 0x1080, 0x00a1, 0x30c2, 0x20e3, 0x5004, 0x4025, 0x7046, 0x6067,
      0x83b9, 0x9398, 0xa3fb, 0xb3da, 0xc33d, 0xd31c, 0xe37f, 0xf35e, 0x02b1,
      0x1290, 0x22f3, 0x32d2, 0x4235, 0x5214, 0x6277, 0x7256, 0xb5ea, 0xa5cb,
      0x95a8, 0x8589, 0xf56e, 0xe54f, 0xd52c, 0xc50d, 0x34e2, 0x24c3, 0x14a0,
      0x0481, 0x7466, 0x6447, 0x5424, 0x4405, 0xa7db, 0xb7fa, 0x8799, 0x97b8,
      0xe75f, 0xf77e, 0xc71d, 0xd73c, 0x26d3, 0x36f2, 0x0691, 0x16b0, 0x6657,
      0x7676, 0x4615, 0x5634, 0xd94c, 0xc96d, 0xf90e, 0xe92f, 0x99c8, 0x89e9,
      0xb98a, 0xa9ab, 0x5844, 0x4865, 0x7806, 0x6827, 0x18c0, 0x08e1, 0x3882,
      0x28a3, 0xcb7d, 0xdb5c, 0xeb3f, 0xfb1e, 0x8bf9, 0x9bd8, 0xabbb, 0xbb9a,
      0x4a75, 0x5a54, 0x6a37, 0x7a16, 0x0af1, 0x1ad0, 0x2ab3, 0x3a92, 0xfd2e,
      0xed0f, 0xdd6c, 0xcd4d, 0xbdaa, 0xad8b, 0x9de8, 0x8dc9, 0x7c26, 0x6c07,
      0x5c64, 0x4c45, 0x3ca2, 0x2c83, 0x1ce0, 0x0cc1, 0xef1f, 0xff3e, 0xcf5d,
      0xdf7c, 0xaf9b, 0xbfba, 0x8fd9, 0x9ff8, 0x6e17, 0x7e36, 0x4e55, 0x5e74,
      0x2e93, 0x3eb2, 0x0ed1, 0x1ef0,
    ];
    let s = hexstring.match(/../g);
    let crc = 0xffff;
    let j, i;
    for (i = 0; i < s.length; i++) {
      let c = 1 * ('0x' + s[i]);
      j = (c ^ (crc >> 8)) & 0xff;
      crc = crcTable[j] ^ (crc << 8);
    }
    let answer = (crc ^ 0) & 0xffff;

    let hex = this.NumToHex(answer);

    //  if ( invert ) return hex.slice(2) + hex.slice(0, 2);
    return hex;
  }

  GenerateQRCodeDATA(QR: QRType) {
    let tipOrConvenienceIndecator = '';
    let tampleteLanguage = '';
    let additionalData = '';
    let AdditionalAmounts = '';
    let saqrDataObj: any = {};
    //validating postal code should start with 1-8 only
    if (QR.postalCode) {
      let str = QR.postalCode.toString();
      const validatepostalcode = str.slice(0, 1);
      if (validatepostalcode > 8) {
        return false;
      }
    }

    const returnLengthString = (val) => {
      if (val < 10) {
        return `0${val}`;
      } else {
        return `${val}`;
      }
    };

    let startingTime = moment();
    let endingTime = moment().add(3, 'm');
    startingTime = startingTime.format('YYYYDDMMThhmmss');
    endingTime = endingTime.format('YYYYDDMMThhmmss');
    let dateAndTime = `B${startingTime}${endingTime}`;
    //unique id to be time by milli sec

    const list = [
      {
        name: 'PayloadFormatIndicator',
        maxLength: 2,
        id: '00',
        mandatory: true,
        value: QR.to === 'merchant' ? '01' : '02',
      }, //static
      {
        name: 'PointofInitiationMethod',
        maxLength: 2,
        id: '01',
        mandatory: true,
        value: QR.dynamic ? '12' : '11',
      }, //static code or dynamic code
      {name: 'visa', maxLength: 99, id: '02', mandatory: false, value: QR.visa},
      {
        name: 'masterCard',
        maxLength: 99,
        id: '04',
        mandatory: false,
        value: QR.masterCard,
      },
      {
        name: 'unionPay',
        maxLength: 99,
        id: '15',
        mandatory: false,
        value: QR.unionPay,
      },
      {
        name: 'GlobalUniqueID',
        maxLength: 16,
        id: '00',
        mandatory: true,
        value: 'SA.GOV.SAMA.SAQR',
      },
      {
        name: 'SAQRid',
        maxLength: 16,
        id: '01',
        mandatory: true,
        value: QR.SAQRid,
      }, //id from sama
      {name: 'ver', maxLength: 6, id: '02', mandatory: true, value: QR.ver}, //version from sama
      {
        name: 'InstanceID',
        maxLength: 2,
        id: '03',
        mandatory: true,
        value: QR.InstanceID,
      }, //from sama
      {
        name: 'dateAndTime',
        maxLength: 31,
        id: '04',
        mandatory: true,
        value: dateAndTime,
      }, //should be start and end date of qr : ByyyymmddThhmmssyyyymmddThhmmss
      {
        name: 'CategoryCode',
        maxLength: 4,
        id: '52',
        mandatory: true,
        value: QR.CategoryCode,
      }, //category of merchant(ex:fastfood resturant) we get from the list of codes provided in the document
      {
        name: 'currencyCode',
        maxLength: 3,
        id: '53',
        mandatory: true,
        value: '682',
      },
      {
        name: 'transAmount',
        maxLength: 13,
        id: '54',
        mandatory: false,
        value: QR.transAmount,
      },
      {
        name: 'fixedFee',
        maxLength: 13,
        id: '56',
        mandatory: false,
        value: QR.fixedFee,
      }, //if i want  to add a fee with a fixed number
      {
        name: 'PercentFee',
        maxLength: 5,
        id: '57',
        mandatory: false,
        value: QR.percentFee,
      }, ///if i want  to add a fee with a percentage number
      {
        name: 'countryCode',
        maxLength: 2,
        id: '58',
        mandatory: true,
        value: 'SA',
      },
      {
        name: 'merchantName',
        maxLength: 25,
        id: '59',
        mandatory: true,
        value: QR.merchantName,
      },
      {
        name: 'merchantCity',
        maxLength: 15,
        id: '60',
        mandatory: true,
        value: QR.merchantCity,
      }, //the name should match the city names provided in the document
      {
        name: 'postalCode',
        maxLength: 10,
        id: '61',
        mandatory: false,
        value: QR.postalCode,
      },
      {name: 'lang', maxLength: 2, id: '00', mandatory: false, value: 'AR'},
      {
        name: 'ArName',
        maxLength: 25,
        id: '01',
        mandatory: false,
        value: QR.arName,
      },
      {
        name: 'ArCity',
        maxLength: 15,
        id: '02',
        mandatory: false,
        value: QR.arCity,
      },
      {
        name: 'billNo',
        maxLength: 25,
        id: '01',
        mandatory: false,
        value: QR.billNo,
      },
      {
        name: 'mobileNo',
        maxLength: 25,
        id: '02',
        mandatory: false,
        value: QR.mobileNo,
      },
      {
        name: 'storeLabel',
        maxLength: 25,
        id: '03',
        mandatory: false,
        value: QR.storeLabel,
      },
      {
        name: 'loyeltyNo',
        maxLength: 25,
        id: '04',
        mandatory: false,
        value: QR.loyeltyNo,
      },
      {
        name: 'RefLabel',
        maxLength: 25,
        id: '05',
        mandatory: false,
        value: QR.RefNo,
      },
      {
        name: 'CustomerLabel',
        maxLength: 25,
        id: '06',
        mandatory: false,
        value: QR.CustomerLabel,
      },
      {
        name: 'TerminalLabel',
        maxLength: 25,
        id: '07',
        mandatory: false,
        value: QR.TerminalLabel,
      },
      {
        name: 'purposeOfTrans',
        maxLength: 25,
        id: '08',
        mandatory: false,
        value: QR.purposeOfTrans,
      },
      {
        name: 'tranVATamount',
        maxLength: 13,
        id: '01',
        mandatory: false,
        value: QR.tranVATamount,
      },

      {
        name: 'AdditionalConsumerDataReq',
        maxLength: 3,
        id: '09',
        mandatory: false,
        value: QR.additionalConsumerDataReq,
      },
      {
        name: 'MerchantTaxID',
        maxLength: 20,
        id: '10',
        mandatory: false,
        value: QR.MerchantTaxID,
      },
      {
        name: 'MerchantChannel',
        maxLength: 3,
        id: '11',
        mandatory: false,
        value: QR.MerchantChannel,
      },
    ];

    for (const item of list) {
      if (item.mandatory == true && item.value === undefined) {
        return false;
      } else if (item.value !== undefined) {
        const Length = item.value.toString().length;
        let result = returnLengthString(Length);
        if (Length <= item.maxLength) {
          saqrDataObj[item.name] = `${item.id}${result}${item.value}`;
        } else {
          return false;
        }
      } else {
        saqrDataObj[item.name] = '';
      }
    }

    const tampleteContentLength = (
      saqrDataObj.GlobalUniqueID +
      saqrDataObj.SAQRid +
      saqrDataObj.ver +
      saqrDataObj.InstanceID +
      saqrDataObj.dateAndTime
    ).length;
    const tampleteContent = `32${tampleteContentLength}${saqrDataObj.GlobalUniqueID}${saqrDataObj.SAQRid}${saqrDataObj.ver}${saqrDataObj.InstanceID}${saqrDataObj.dateAndTime}`;

    if (QR.fixedFee !== undefined) {
      tipOrConvenienceIndecator = `550202${saqrDataObj.fixedFee}`; //optional //length = 99
    }
    if (QR.percentFee !== undefined) {
      tipOrConvenienceIndecator = `550203${saqrDataObj.PercentFee}`; //optional //length = 99
    }

    if (QR.arName !== undefined) {
      const tempLangLength =
        `${saqrDataObj.lang}${saqrDataObj.ArName}${saqrDataObj.ArCity}`.length;
      tampleteLanguage = `64${tempLangLength}${saqrDataObj.lang}${saqrDataObj.ArName}${saqrDataObj.ArCity}`;
    }

    if (QR.tranVATamount !== undefined) {
      let AdditionalAmountslength =
        `${saqrDataObj.GlobalUniqueID}${saqrDataObj.tranVATamount}`.length;
      AdditionalAmounts = `54${AdditionalAmountslength}${saqrDataObj.GlobalUniqueID}${saqrDataObj.tranVATamount}`;
      let additionalDataLength =
        `${saqrDataObj.billNo}${saqrDataObj.mobileNo}${saqrDataObj.storeLabel}${saqrDataObj.loyeltyNo}${saqrDataObj.RefLabel}${saqrDataObj.CustomerLabel}${saqrDataObj.TerminalLabel}${saqrDataObj.purposeOfTrans}${saqrDataObj.AdditionalConsumerDataReq}${saqrDataObj.MerchantTaxID}${saqrDataObj.MerchantChannel}${AdditionalAmounts}`
          .length;
      additionalData = `62${additionalDataLength}${saqrDataObj.billNo}${saqrDataObj.mobileNo}${saqrDataObj.storeLabel}${saqrDataObj.loyeltyNo}${saqrDataObj.RefLabel}${saqrDataObj.CustomerLabel}${saqrDataObj.TerminalLabel}${saqrDataObj.purposeOfTrans}${saqrDataObj.AdditionalConsumerDataReq}${saqrDataObj.MerchantTaxID}${saqrDataObj.MerchantChannel}${AdditionalAmounts}`;
    }

    let getCRC = `${
      saqrDataObj.PayloadFormatIndicator +
      saqrDataObj.PointofInitiationMethod +
      saqrDataObj.visa +
      saqrDataObj.masterCard +
      saqrDataObj.unionPay +
      tampleteContent +
      saqrDataObj.CategoryCode +
      saqrDataObj.currencyCode +
      saqrDataObj.transAmount +
      tipOrConvenienceIndecator +
      saqrDataObj.countryCode +
      saqrDataObj.merchantName +
      saqrDataObj.merchantCity +
      saqrDataObj.postalCode +
      additionalData +
      tampleteLanguage
    }6304`;
    let CRC = this.CalulateCRC16(getCRC).toString(16).toUpperCase();
    let final =
      saqrDataObj.PayloadFormatIndicator +
      saqrDataObj.PointofInitiationMethod +
      saqrDataObj.visa +
      saqrDataObj.masterCard +
      saqrDataObj.unionPay +
      tampleteContent +
      saqrDataObj.CategoryCode +
      saqrDataObj.currencyCode +
      saqrDataObj.transAmount +
      tipOrConvenienceIndecator +
      saqrDataObj.countryCode +
      saqrDataObj.merchantName +
      saqrDataObj.merchantCity +
      saqrDataObj.postalCode +
      additionalData +
      tampleteLanguage +
      `6304${CRC}`;
    return final;
  }

  GetDataFromQR(QR: string) {
    const LangItems = (id) => {
      switch (id) {
        case '00':
          return 'lang';

        case '01':
          return 'ArName';

        case '02':
          return 'ArCity';
        default:
          return '';
      }
    };

    const addAmountItems = (id) => {
      switch (id) {
        case '00':
          return 'GlobalUniqueID';

        case '01':
          return 'TransVATamount';
        default:
          return '';
      }
    };

    const additionalDataItems = (id) => {
      switch (id) {
        case '01':
          return 'billNo';

        case '02':
          return 'mobileNo';
        case '03':
          return 'storeLabel';
        case '04':
          return 'loyeltyNo';
        case '05':
          return 'RefNo';
        case '06':
          return 'CustomerLabel';
        case '07':
          return 'TerminalLabel';
        case '08':
          return 'purposeOfTrans';
        case '09':
          return 'AdditionalConsumerDataReq';
        case '10':
          return 'MerchantTaxID';
        case '11':
          return 'MerchantChannel';
        case '54':
          return 'AdditionalAmounts';
        default:
          return '';
      }
    };

    const idItems = (id) => {
      switch (id) {
        case '00':
          return 'GlobalUniqueID';

        case '01':
          return 'SAQRid';

        case '02':
          return 'ver';
        case '03':
          return 'InstanceID';
        case '04':
          return 'dateAndTime';
        default:
          return '';
      }
    };

    const mainItems = (id) => {
      switch (id) {
        case '00':
          return 'PayloadFormatIndicator';

        case '01':
          return 'PointofInitiationMethod';

        case '02':
          return 'visa';

        case '04':
          return 'masterCard';

        case '15':
          return 'UnionPay';

        case '32':
          return 'templateContent';

        case '52':
          return 'categoryCode';

        case '53':
          return 'currencyCode';

        case '54':
          return 'transAmount';
        case '55':
          return 'tipOrConvenienceIndecator';
        case '56':
          return 'fixedFee';
        case '57':
          return 'PercentFee';
        case '58':
          return 'countryCode';
        case '59':
          return 'merchantName';
        case '60':
          return 'merchantCity';
        case '61':
          return 'postalCode';
        case '62':
          return 'additionalData';
        case '63':
          return 'crc';
        case '64':
          return 'tampleteLanguage';
      }
    };

    //============== START ================
    let string = QR;
    let obj: any = {};
    let isValid = true;
    while (string !== '') {
      let Length: any = string.substring(2, 4);
      let id = string.substring(0, 2);
      let objName = mainItems(id);
      if (isNaN(Length) || objName === undefined) {
        isValid = false;
        break;
      }
      let item = string.substring(4, 4 + parseInt(Length));
      obj[objName] = item;
      string = string.substring(4 + parseInt(Length));
    }

    const getIDDATA = (obj, type) => {
      const obj2 = {};
      while (obj !== '') {
        let Length = obj.substring(2, 4);
        let _id = obj.substring(0, 2);

        let objName =
          type === 'id'
            ? idItems(_id)
            : type === 'addData'
              ? additionalDataItems(_id)
              : type === 'lang'
                ? LangItems(_id)
                : addAmountItems(_id);
        if (isNaN(Length) || objName === undefined) {
          isValid = false;
          break;
        }
        let subitem = obj.substring(4, 4 + parseInt(Length));
        obj2[objName] = subitem;
        obj = obj.substring(4 + parseInt(Length));
      }
      if (isValid) {
        return obj2;
      }
      return;
    };

    if (obj.templateContent !== undefined) {
      obj.templateContent = getIDDATA(obj.templateContent, 'id');
    }
    if (obj.additionalData !== undefined) {
      obj.additionalData = getIDDATA(obj.additionalData, 'addData');
      if (
        obj.additionalData !== undefined &&
        obj.additionalData.AdditionalAmounts !== undefined
      ) {
        obj.additionalData.AdditionalAmounts = getIDDATA(
          obj.additionalData.AdditionalAmounts,
          'add'
        );
      }
    }
    if (obj.tampleteLanguage !== undefined) {
      obj.tampleteLanguage = getIDDATA(obj.tampleteLanguage, 'lang');
    }
    obj.to = obj.PayloadFormatIndicator === '01' ? 'merchant' : 'consumer';

    if (isValid) {
      return obj;
    } else {
      return isValid;
    }
  }

  GenerateQRCodeDataLatest(qrData: any) {
    let additionalData = '';
    let saqrDataObj: any = {};

    let creationTime = moment().format('YYYYDDMMThhmmss');
    let expiryDate: any;
    if (qrData?.type === Util.Constants.QR_CODE_TYPES.REQUEST_MONEY) {
      expiryDate = moment().add(2, 'd').format('YYYYDDMMThhmmss');
    }
    const returnLengthString = (val) => {
      if (val < 10) {
        return `0${val}`;
      } else {
        return `${val}`;
      }
    };

    const list = [
      {
        name: 'creationDate',
        maxLength: 31,
        id: '01',
        mandatory: true,
        value: creationTime,
      },
      {
        name: 'mobileNo',
        maxLength: 25,
        id: '02',
        mandatory: true,
        value: qrData.mobileNo,
      },
      {name: 'currency', maxLength: 3, id: '03', mandatory: true, value: 'SAR'},
      {
        name: 'amount',
        maxLength: 13,
        id: '04',
        mandatory: false,
        value: qrData.amount || '0.00',
      },
      {
        name: 'countryCode',
        maxLength: 2,
        id: '05',
        mandatory: true,
        value: 'SA',
      },
      {
        name: 'to',
        maxLength: 25,
        id: '06',
        mandatory: false,
        value: qrData.to || 'consumer',
      },
      {
        name: 'type',
        maxLength: 13,
        id: '07',
        mandatory: false,
        value: qrData.type || Util.Constants.QR_CODE_TYPES.SEND_MONEY,
      },
      {
        name: 'name',
        maxLength: 13,
        id: '08',
        mandatory: false,
        value: qrData.name,
      },
      {
        name: 'category',
        maxLength: 20,
        id: '09',
        mandatory: false,
        value: qrData.category || '',
      },
      {
        name: 'expiryDate',
        maxLength: 31,
        id: '10',
        mandatory: false,
        value: expiryDate,
      },
      {
        name: 'requestId',
        maxLength: 200,
        id: '11',
        mandatory: false,
        value: qrData.requestId || '---',
      },
      {
        name: 'walletNumber',
        maxLength: 9,
        id: '12',
        mandatory: false,
        value: qrData.walletNumber || '---',
      },
    ];

    for (const item of list) {
      if (item.mandatory == true && item.value === undefined) {
        return false;
      } else if (item.value !== undefined) {
        const Length = item.value.toString().length;
        let result = returnLengthString(Length);
        if (Length <= item.maxLength) {
          saqrDataObj[item.name] = `${item.id}${result}${item.value}`;
        } else {
          return false;
        }
      } else {
        saqrDataObj[item.name] = '';
      }
    }

    const tampleteContentLength = saqrDataObj.creationDate.length;
    const tampleteContent = `01${tampleteContentLength}${saqrDataObj.creationDate}`;

    if (
      qrData?.type === Util.Constants.QR_CODE_TYPES.REQUEST_MONEY &&
      qrData?.amount &&
      Number(qrData?.amount) > 0
    ) {
      additionalData = `${saqrDataObj.type}${saqrDataObj.name}${saqrDataObj.category}${saqrDataObj.expiryDate}${saqrDataObj.amount}${saqrDataObj.walletNumber}${saqrDataObj.requestId}`;
    } else {
      additionalData = `${saqrDataObj.mobileNo}${saqrDataObj.name}`;
    }

    let final =
      tampleteContent +
      saqrDataObj.currency +
      saqrDataObj.countryCode +
      additionalData;
    return final;
  }

  GetDataFromQRLatest(QR: string) {
    const mainItems = (id: string) => {
      switch (id) {
        case '01':
          return 'creationDate';
        case '02':
          return 'mobileNo';
        case '03':
          return 'currency';
        case '04':
          return 'amount';
        case '05':
          return 'countryCode';
        case '06':
          return 'to';
        case '07':
          return 'type';
        case '08':
          return 'name';
        case '09':
          return 'category';
        case '10':
          return 'expiryDate';
        case '11':
          return 'requestId';
        case '12':
          return 'walletNumber';
      }
    };

    let string = QR;
    let obj: any = {};
    let isValid = true;
    while (string !== '') {
      let id = string.substring(0, 2);
      const endNum = id == '11' ? 5 : 4;
      let Length: any = string.substring(2, endNum);
      let objName = mainItems(id);
      if (isNaN(Length) || objName === undefined) {
        isValid = false;
        break;
      }
      let item = string.substring(endNum, endNum + parseInt(Length));
      obj[objName] = item;
      string = string.substring(endNum + parseInt(Length));
    }

    if (isValid) {
      return obj;
    } else {
      return isValid;
    }
  }

  CalulateCRC16(string) {
    let crc = 0x0000;
    let str = string;
    for (let pos = 0; pos < str.length; pos++) {
      crc ^= str.charCodeAt(pos);
      for (let i = 8; i !== 0; i--) {
        if ((crc & 0x0001) !== 0) {
          crc >>= 1;
          crc ^= 0xa001;
        } else {
          crc >>= 1;
        }
      }
    }
    return crc;
  }

  SetApplePayPaymentDetails(data: {
    id: string;
    totalLabel: string;
    totalAmt: string;
    itemsList: {label: string; value: string}[];
  }) {
    const details = {
      id: data.id,
      displayItems: data.itemsList.map((x) => ({
        label: x.label,
        amount: {currency: 'SAR', value: x.value},
      })),
      total: {
        label: data.totalLabel,
        amount: {currency: 'SAR', value: data.totalAmt},
      },
    };

    return new PaymentRequest(Constants.APPLE_PAY_METHOD_DATA, details);
  }

  /**
   * Remove comma from the amount
   * @param amount
   * @returns {string}
   * @constructor
   */
  MoneyFormatRemove(amount: string) {
    return amount.replace(',', '');
  }

  IsSarCurrency(currency?: string) {
    return ['sar', 'SAR', 'ريال', '﷼'].includes(currency?.trim() ?? '');
  }

  CardManageAction(reason) {
    switch (reason) {
      case 2014:
        return '3';
      case 2013:
        return '3';
      case 2012:
        return '4';
      case 2011:
        return '3';
      default:
        return '9';
    }
  }

  FormatDateRelativeToToday(date: string): string {
    moment.locale("en");
    const momentDate = moment(date);
    const currentDate = moment();
    return moment(momentDate).calendar(null, {
      lastDay: `[${i18n.t('general.yesterday')}]`,
      sameDay: 'h:mm a',
      nextDay: `[${i18n.t('general.tomorrow')}]`,
      sameWeek: 'DDDD',
      lastWeek: 'MMM D',
      sameYear: 'MMM D',
      sameMonth: 'MMM D',
      lastMonth: 'MMM D',
      sameElse: momentDate.isSame(currentDate, 'year') ? 'MMM D' : 'MMM D,YYYY',
    });
  }

  FormatDateRelativeToToday2(date: string): string {
    const momentDate = moment(date);
    const currentDate = moment();
    return moment(momentDate).calendar(null, {
      lastDay: `[${i18n.t('general.yesterday')}]`,
      sameDay: `[${i18n.t('general.today')}]`,
      nextDay: `[${i18n.t('general.tomorrow')}]`,
      sameWeek: 'DDDD',
      lastWeek: 'MMM D',
      sameYear: 'MMM D',
      sameMonth: 'MMM D',
      lastMonth: 'MMM D',
      sameElse: momentDate.isSame(currentDate, 'year') ? 'MMM D' : 'MMM D,YYYY',
    });
  }

  SortSectionListOnTitle(
    currentList: {title: string; data: Object[]}[],
    newList: {title: string; data: Object[]}[]
  ) {
    let list = currentList;
    if (
      currentList &&
      currentList.length &&
      newList.length &&
      currentList[currentList.length - 1].title === newList[0].title
    ) {
      list = [...currentList];
      currentList[currentList.length - 1].data.push(...newList[0].data);

      return [...(list === null ? [] : currentList), ...newList.slice(1)];
    } else {
      return [...(list === null ? [] : currentList), ...newList];
    }
  }

  GetTxnType(type: string, subTitle: boolean) {
    return GetTransactionType(type, subTitle);
  }

  /**
   * Get first 2 Char from a string.
   * used in name to show first 2 char from the full name
   * @param string
   * @returns {string}
   * @constructor
   */
  GetCharsFromString(string: string) {
    try {
      const name = string.trim().split(' ');
      if (name.length > 1) {
        return `${name[0][0]?.toUpperCase()}`;
      } else if (name.length === 1) {
        return `${name[0][0]?.toUpperCase()}`;
      } else {
        return '---';
      }
    } catch (e) {
      return '---';
    }
  }

  getFirstTwoInitials(string: string) {
    try {
      const nameParts = string.trim().split(' ').filter(Boolean); // remove extra spaces

      if (nameParts.length >= 2) {
        // Take first char of first word + first char of second word
        return `${nameParts[0][0]?.toUpperCase()}${nameParts[1][0]?.toUpperCase()}`;
      } else if (nameParts.length === 1) {
        // Only one word → just take the first letter
        return `${nameParts[0][0]?.toUpperCase()}`;
      } else {
        return '--';
      }
    } catch {
      return '--';
    }
  }

  GetTransactionListData(txnData: any) {
    return GetTxnLstsData(txnData, this);
  }

  getAllowedCountries(val) {
    if (val.AllAllowed === true) {
      let i;
      let array: any = [];
      for (i = 0; i < Util.Constants.COUNTRIES.length; i++) {
        array.push(Util.Constants.COUNTRIES[i].code);
      }
      return array;
    } else {
      return val.AllowedList;
    }
  }

  ChangeCurrency(val) {
    if (val === 'SAR') {
      return i18n.t('general.sar');
    } else {
      return val;
    }
  }

  getCountryNameFromCode(countryCode) {
    try {
      const COUNTRIES = JSON.parse(
        this.getRemoteValue(
          Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.COUNTRIES_LIST
        )
      );
      const country = COUNTRIES.find((country) => country.code === countryCode);
      if (!country) {
        return countryCode;
      }
      return languageUtil.translate({
        ar: country?.name_ar,
        en: country?.name_en,
      });
    } catch (error) {
      console.error('getCountryNameFromCode', error);
    }
    return countryCode;
  }

  getStrapiList(listId) {
    let remoteValue;
    switch (listId) {
      case '007':
        remoteValue = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.CAR_MODELS;
        break;
      case '009':
        remoteValue = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.CAR_TYPES;
        break;
      case '008':
        remoteValue = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.CAR_COLORS;
        break;
      case '011':
        remoteValue = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SAUDI_REGIONS;
        break;
      case '005':
        remoteValue = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SAUDI_CITIES;
        break;
      case '003':
        remoteValue = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.PROFESSIONS;
        break;
      case '0010':
        remoteValue = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.NATIONALITIES;
        break;
    }
    return JSON.parse(this.getRemoteValue(remoteValue));
  }

  GetTransactionDetailsData(txnData): TransactionDetailsType {
    const result = GetTxnDtsData(txnData, this);
    return result;
  }

  SearchContactsList(
    contacts: ContactsListType,
    search: string = ''
  ): ContactsListType {
    if (!search) {
      return contacts;
    }
    return (contacts || [])?.filter(
      (contact) =>
        contact?.mobile?.includes(search) ||
        contact?.fullName?.toLowerCase()?.includes(search.toLowerCase())
    );
  }

  CheckContactsPermission(askForPermission: boolean = true): Promise<boolean> {
    return new Promise(async (resolve) => {
      if (!CONTACTS_PERMISSION) {
        resolve(false);
        return;
      }
      try {
        const status = await Permissions.check(CONTACTS_PERMISSION);

        if (
          status === Permissions.RESULTS.GRANTED ||
          status === Permissions.RESULTS.LIMITED
        ) {
          resolve(true);
          return;
        }

        //if the user passed false for askForPermission, then we just return the current status.
        if (askForPermission === false) {
          resolve(false);
          return;
        }

        if (status === Permissions.RESULTS.BLOCKED) {
          // The system won't show the permission dialog again once blocked -
          // send the user to Settings instead of silently re-requesting.
          this.Alert(
            i18n.t('general.contactPermission'),
            i18n.t('general.messages.11'),
            '33',
            i18n.t('general.settings'),
            i18n.t('general.cancel'),
            async (id, isSuccess) => {
              if (isSuccess === true) {
                await Linking.openSettings();
              }
            }
          );
          resolve(false);
          return;
        }

        const result = await Permissions.request(CONTACTS_PERMISSION);
        resolve(
          result === Permissions.RESULTS.GRANTED ||
            result === Permissions.RESULTS.LIMITED
        );
      } catch (e) {
        Util.Functions.Logging(e, 'error');
        resolve(false);
      }
    });
  }

  Share(message: string) {
    ReactShare.share({message: message});
  }

  ShareTransaction(msgObject: {
    type: string;
    amount: number | string;
    name: any;
    date: string;
    reference?: string;
    message?: string;
    beneficiaryName?: string;
    ibanNumber?: string;
    transactionRequestType?: string;
    bankName?: string;
    walletName?: string;
    payoutLocation?: string;
    deliveryOption?: string;
  }) {
    const messageMap = {
      BANK_DEPOSIT: 'IntTransfer.NewShare.Message1',
      WILL_CALL: 'IntTransfer.NewShare.Message3',
      DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message2',
    };
    return i18n.t(
      msgObject.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE ||
        msgObject.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK
        ? 'Local.ShareText.Message'
        : msgObject?.deliveryOption
          ? messageMap[msgObject.deliveryOption] || 'general.messages.35'
          : 'general.messages.35',
      {
        type: msgObject?.type,
        name: languageUtil.translate(msgObject?.name),
        amount: msgObject?.amount,
        beneficiaryName: msgObject?.beneficiaryName,
        ibanNumber: msgObject?.ibanNumber,
        bankName: msgObject?.bankName,
        date: msgObject?.date,
        reference: msgObject?.reference,
        message: msgObject?.message,
        WALLET_NAME: msgObject?.walletName,
        payoutLocation: msgObject?.payoutLocation,
      }
    );
  }

  RenderCardTypeIcon = (
    cardNum: string,
    size: number = 40,
    hight?: number,
    fill?: string,
    cardType?: string,
    style?: any
  ) => {
    let type: string;
    if (cardType) {
      type = cardType;
    } else {
      type = this.GetCreditCardType(cardNum);
    }
    const {AppStylesV2} = useTheme();

    switch (type) {
      case Util.Constants.CREDIT_CARD_TYPES.MADA:
        return (
          <Icon
            name={'MADA'}
            width={size}
            height={size || hight}
            fill={fill}
            style={style}
          />
        );
      case Util.Constants.CREDIT_CARD_TYPES.VISA:
        return (
          <Icon
            name={'Visa'}
            width={size}
            height={size}
            fill={fill}
            style={style}
          />
        );
      case Util.Constants.CREDIT_CARD_TYPES.MASTER:
        return (
          <Icon
            name={'Mastercard'}
            width={size}
            height={size}
            fill={fill}
            style={style}
          />
        );
    }
    return null;
  };

  IsIOS() {
    return Platform.OS === 'ios';
  }

  IsArabic() {
    return i18n?.language === 'ar';
  }

  ShakeAnimation = (animationVar) => {
    animationVar.setValue(0);
    Animated.loop(
      Animated.timing(animationVar, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      {iterations: 2}
    ).start();
  };

  GetProfileImageURI = (
    imgName,
    size: 'small' | 'medium' = 'small',
    isBase64 = false
  ) => {
    if (!isBase64) {
      return `${
        API.CONSTANTS.API_URLS.STRAPI_API
      }/uploads/${size}_${imgName}?${new Date()}`;
    } else {
      return `${imgName}`;
    }
  };

  GetNameBgColor = (str) => {
    if (!str) {
      str = '';
    }
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    var h = hash % 360;
    return 'hsl(' + h + ', ' + 50 + '%, ' + 40 + '%)';
  };

  GetNameLightBgColor = (str) => {
    if (!str) {
      str = '';
    }
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    const h = hash % 360; // hue can be between 0 and 360
    const s = 50; // saturation at 50%
    const l = 70 + (hash % 21); // luminance between 70% and 90%
    return `hsl(${h}, ${s}%, ${l}%)`;
  };

  ValidIBAN = (ibanValue: string) => {
    const iban = require('./iban');
    let validationCode = iban.validate_saudi_iban(ibanValue);
    if (validationCode === 0) {
      return true;
    } else {
      return false;
    }
  };
  ValidURPayCard = (cardValue: string) => {
    let card;
    if (cardValue) {
      card = cardValue.substring(0, 6);
      if (card === '457553') {
        return false;
      } else {
        return true;
      }
    }
    return true;
  };

  /**
   * second paramter will return if first time or not
   * @param askForPermission
   * @returns {Promise<unknown>}
   * @constructor
   */
  async CheckNotificationPermission(
    askForPermission: boolean = false
  ): Promise<{enabled: boolean; isFirstTime: boolean}> {
    return new Promise(async (resolve) => {
      const isFirstTime =
        (await AsyncStorage.getItem(
          Util.Constants.ASYNC_STORAGE_KEYS.IS_FIRST_TIME_OPEN
        )) === '1';

      const isIOS = Util.Functions.IsIOS();

      if (askForPermission) {
        if (isIOS) {
          const messagingInstance = getMessaging();
          const authStatus = await requestPermission(messagingInstance);
          const enabled =
            authStatus === AuthorizationStatus.AUTHORIZED ||
            authStatus === AuthorizationStatus.PROVISIONAL;

          resolve({enabled: enabled, isFirstTime});
        } else {
          await Permissions.requestNotifications(['alert', 'sound']);
          const checkNotification = await Permissions.checkNotifications();

          resolve({
            enabled: checkNotification.status === 'granted',
            isFirstTime,
          });
        }
      } else {
        if (isIOS) {
          PushNotification.checkPermissions((permList) => {
            resolve({
              enabled: Boolean(permList?.alert || false) === true,
              isFirstTime,
            });
          });
        } else {
          const checkNotification = await Permissions.checkNotifications();

          resolve({
            enabled: checkNotification.status === 'granted',
            isFirstTime,
          });
        }
      }
    });
  }

  async ReadNotificationMessages() {
    const messagingInstance = getMessaging();
    const unsubscribe = onMessage(messagingInstance, async (remoteMessage) => {
      const pushAction =
        remoteMessage?.data?.Action ?? remoteMessage?.data?.action;

      // A chat push that lands while the app is open is shown as an in-app
      // banner instead of an OS notification, so it can be suppressed when the
      // user is already reading that conversation. Returning early also skips
      // the inbox counter refresh below: chat messages are not inbox items.
      if (pushAction === URPAY_CHAT_PUSH_ACTION) {
        DeviceEventEmitter.emit(
          Constants.EVENTS_LIST.CHAT_IN_APP_MESSAGE,
          remoteMessage?.data
        );
        return;
      }

      try {
        if (
          Platform.OS === 'android' &&
          typeof remoteMessage.notification !== 'undefined'
        ) {
          handleWalletsManualPN({...(remoteMessage || {}), foreground: true});
          PushNotification.localNotification({
            id: '33',
            title: remoteMessage.notification.title,
            message: remoteMessage.notification.body,
            userInfo: remoteMessage.data,
            channelId: 'default',
          });
        }
      } catch (e) {
        console.error('localNotification', e);
      }
      if (remoteMessage.notification && Util.Functions.isLoggedIn() === true) {
        await Util.SharedProcess.GetNotificationsCounter();
      }
      if (
        remoteMessage?.data?.action === 'nafath-id-verification-reject' ||
        remoteMessage?.data?.action === 'nafath-id-verification-success'
      ) {
        return DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.Nafath_Success,
          remoteMessage?.data?.action ?? remoteMessage?.data?.Action
        );
      }
      if (remoteMessage?.data?.Action === 'UpdateBeneficiaryStatus') {
        DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.IVR_ACTIVIATION);
      }
      DeviceEventEmitter.emit(
        Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED,
        remoteMessage?.data?.RequestId
      );
      // if (true) {
      //   //remoteMessage?.data?.urpayWinner){
      //   await AsyncStorage.setItem(
      //     Util.Constants.ASYNC_STORAGE_KEYS.IS_URPAY_WINNER,
      //     true,
      //   );
      // }
    });

    this.notificationHandler = unsubscribe;
    return unsubscribe;
  }

  async ReadBackgroundNotificationMessages() {
    const messagingInstance = getMessaging();
    const unsubscribe = setBackgroundMessageHandler(
      messagingInstance,
      async (remoteMessage) => {
        switch (remoteMessage?.data?.Action) {
          case 'UpdateBeneficiaryStatus':
            return (
              DeviceEventEmitter.emit(
                Util.Constants.EVENTS_LIST.IVR_ACTIVIATION
              ),
              DeviceEventEmitter.emit(
                Util.Constants.EVENTS_LIST.FOOD_ORDER_STATUS_CHANGED,
                remoteMessage?.data?.RequestId
              )
            );
          case 'nafath-id-verification-success' ||
            'nafath-id-verification-rejects':
            return DeviceEventEmitter.emit(
              Util.Constants.EVENTS_LIST.Nafath_Success,
              remoteMessage?.data?.action ?? remoteMessage?.data?.Action
            );
        }
      }
    );
    this.notificationBackgroundHandler = unsubscribe;
    return unsubscribe;
  }

  figmaWidth(width, totalWidth = 375) {
    const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} =
      Dimensions.get('window');

    return (width / totalWidth) * SCREEN_WIDTH;
  }

  figmaHeight(height, totalHeight = 812) {
    const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} =
      Dimensions.get('window');

    return (height / totalHeight) * SCREEN_HEIGHT;
  }

  /**
   * used to navigate to specific page when user click on the push notification
   * @param pushPayload
   * @constructor
   */
  PushNotificationNavigation = async (pushPayload) => {
    const {LoginStatus, UserTierDetails, UserDetails}: ReducerTypes =
      RootReducer.getState();

    if (!pushPayload && Util.Functions.isLoggedIn()) {
      return;
    }

    try {
      API.API_Calls.Notifications.notificationMessageStatus({
        NotificationMsgId: pushPayload?.data?.Notification_ID,
        NotificationMsgDeliveryStatus: 'C',
      }).then;
    } catch (e) {
      console.error('notificationMessageStatus', e);
    }

    if (pushPayload.action?.startsWith('survey_')) {
      pushPayload.action = pushPayload.extra?.templateId
        ?.split('-')
        .join('_')
        .toUpperCase();
    }
    const prefixesURL =
      Env?.environmentValue?.toLowerCase() !== 'sit' ? 'urpay' : 'urpaySIT';

    if (pushPayload.action?.startsWith(`${prefixesURL}://w/`)) {
      Linking.openURL(pushPayload.action);
      return;
    }
    const hasAbnormalDeviceLogin = _.some(UserDetails?.blocks, {
      blockReason: 'ABNORMAL_DEVICE_LOGIN',
    });
    if (hasAbnormalDeviceLogin) {
      return;
    }
    switch (pushPayload.action) {
      case 'RequestDetails':
        this.navigation.navigate(PrivateRoutes.REQUEST_MONEY.DETAILS, {
          id: pushPayload.id,
        });
        break;
      case 'ShowEdiyah':
        this.navigation.navigate(PrivateRoutes.SHEEP.SHEEP_GAME, {
          screen: 'sheepUrpayEid',
          params: {
            id: pushPayload?.id,
            amount: {amount: pushPayload?.data?.AMOUNT, currency: 'SAR'},
          },
        });
        break;
      case 'ShowGroup':
        this.navigation.navigate(PrivateRoutes.SHEEP.SHEEP_GAME, {
          id: pushPayload?.id,
        });
        break;
      case 'nafath-id-verification-success':
        return this.navigation.navigate(
          PRV_Routes.DASHBOARD.MultiStepVerifications,
          {id: pushPayload.id, nafathSuccess: true}
        );
      case 'nafath-id-verification-reject':
        return this.navigation.navigate(
          PrivateRoutes.DASHBOARD.MultiStepVerifications,
          {id: pushPayload.id, nafathSuccess: false}
        );
      case 'family-missions-action':
        return (
          // DeviceEventEmitter.emit(
          //   Util.Constants.EVENTS_LIST.MISSION_DETAILS,
          //   pushPayload?.data?.MissionId,
          // ),
          this.navigation.navigate(
            PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DETAILS,
            {id: pushPayload?.data?.MissionId}
          )
        );
      case 'family-missions-delete-action':
        return (
          console.log(
            'pushPayload>',
            pushPayload?.data?.MissionId,
            pushPayload
          ),
          // DeviceEventEmitter.emit(
          //   Util.Constants.EVENTS_LIST.MISSION_DETAILS,
          //   pushPayload?.data?.MissionId,
          // ),
          ['EXTERNAL_FAMILY', 'FAMILY'].includes(UserTierDetails.code)
            ? this.navigation.navigate(
                PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD
              )
            : null
        );
      case 'nafath-id-verification-success' || 'nafath-id-verification-rejects':
        return DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.Nafath_Success,
          pushPayload?.data?.action
        );
      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        this.navigation.navigate(ModalRoutes.TRANSACTION_DETAILS, {
          id: pushPayload.id,
          type: pushPayload.action,
          ...(pushPayload.extra ?? {}),
        });
        break;
      case 'UpdateBeneficiaryStatus':
        return DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.IVR_ACTIVIATION
        );
      case 'RECIEVED-GIFTS-REQUEST':
        this.navigation.navigate(PrivateRoutes.SENDGIFT.SEND_GIFT);
        break;
      case 'receivedExpenseShareDetails':
        console.log('receivedExpenseShareDetails', pushPayload);

        setTimeout(
          () =>
            this.navigation.navigate(
              PrivateRoutes.EXPENSE.INDIVIDUAL_RECEIVED_DETAILS,
              {
                expenseId: pushPayload?.data?.expenseId,
                groupId: pushPayload?.data?.groupId,
                shareId: pushPayload?.data?.shareId,
                isNotification: true,
              }
            ),
          1500
        );

        break;
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case 'sentExpenseShareDetails':
        setTimeout(
          () =>
            this.navigation.navigate(
              PrivateRoutes.EXPENSE.INDIVIDUAL_SENT_DETAILS,
              {
                expenseId: pushPayload?.data?.expenseId,
                groupId: pushPayload?.data?.groupId,
                shareId: pushPayload?.data?.shareId,
                isNotification: true,
              }
            ),
          1500
        );
        break;
      case 'TOPUP_REMINDER':
        this.navigation.navigate(PRv2.TOPUP.TOPUP, {
          screen: PRv2.TOPUP.LOW_BALANCE_ALERT.BALANCE_LIMIT,
        });
        break;
      case 'TOPUP':
        this.navigation.navigate(PRv2.TOPUP.TOPUP, {
          screen: PRv2.TOPUP.SETTINGS,
        });
        break;
      case 'UpdateKyc':
        ['EXTERNAL_FAMILY', 'FAMILY'].includes(UserTierDetails.code)
          ? this.navigation.navigate(
              PrivateRoutes.DASHBOARD.MultiStepVerifications,
              {index: 1}
            )
          : this.navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepKyc);
        break;
      case 'DigitalNewGift':
        const {DEEP_LINK} = pushPayload?.data ?? {};
        if (DEEP_LINK) {
          const {searchParams} = new URL(DEEP_LINK);
          const giftOrderId = searchParams.get('giftOrderId');

          this.navigation.navigate('DMPContainer', {
            screen: MarketPlaceRoutesList.DIGITAL.NEW_GIFT,
            params: {giftOrderId},
          });
        }
        break;
      case 'ADD_MANUAL_CARD_PROVISION':
        if (
          ['SAMSUNG_PAY', 'GOOGLE_WALLET'].includes(
            pushPayload.data?.walletType
          )
        ) {
          DeviceEventEmitter.emit(
            'DASHBOARD_MODAL_HANDLER',
            'DASHBOARD_MODAL_SPAY'
          );
        }
        break;
      case 'user-kyc-near-expiration': {
        const consumerId = UserDetails.consumerId;
        API.invalidatePostUrls('v1/tiers');
        await Util.SharedProcess.GetConsumerDetails(consumerId, true);
        const tierCode = UserTierDetails.code;
        const isFamilyTier = [
          Util.Constants.TIER_CODES.FAMILY,
          Util.Constants.TIER_CODES.EXTERNAL_FAMILY,
        ].includes(tierCode);

        const targetRoute = isFamilyTier
          ? PrivateRoutes.DASHBOARD.MultiStepVerifications
          : PrivateRoutes.DASHBOARD.MultiStepKyc;

        this.navigation.navigate(
          targetRoute,
          isFamilyTier ? {index: 1} : undefined
        );

        break;
      }
      case 'DigitalProductDetails':
        const productSku = pushPayload?.data?.PRODUCT_SKU ?? null;
        if (productSku) {
          this.navigation.navigate(PrivateRoutes.MAIN_TABS.MARKET_PLACE, {
            screen: MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE,
          });
          setTimeout(() => {
            this.navigation.navigate(PrivateRoutes.MAIN_TABS.MARKET_PLACE, {
              screen: MarketPlaceRoutesList.PRODUCT_DETAILS,
              initial: false,
              params: {sku: productSku},
            });
          }, 1000);
        }
        break;
      case 'groupDetails':
        setTimeout(
          () =>
            this.navigation.navigate(PrivateRoutes.QATTA, {
              screen: QATTA_ROUTES.GROUP_DETAILS,
              params: {group: {groupId: pushPayload?.data?.groupId}},
            }),
          1500
        );
        break;
      case URPAY_CHAT_PUSH_ACTION: {
        const chatId = pushPayload?.data?.chatId;
        if (!chatId) {
          return;
        }

        const senderId = pushPayload?.data?.senderId;
        // The conversation screen reads `{chatId, contact}` and normalizes
        // `contact.userId || contact.mobile` itself, so the push only has to
        // carry the peer's id; name/icon are cosmetic until the chat doc loads.
        this.navigation.navigate(URPAY_CONTACTS_CHAT_CONVERSATION_ROUTE, {
          chatId,
          contact: {
            userId: senderId,
            mobile: senderId,
            name: pushPayload?.data?.senderName || senderId,
            img: pushPayload?.data?.senderIcon || '',
          },
        });
        break;
      }
      default:
        return;
    }
  };

  /**
   * used to extract the key from push notification based on notification action
   * @param action
   * @param payload
   * @returns {null|*}
   * @constructor
   */
  PushNotificationGetIdFromPayload(action: string, payload) {
    const {UserTierDetails}: ReducerTypes = RootReducer.getState();

    if (action?.startsWith('survey_')) {
      return payload.RequestId;
    }

    switch (action) {
      case 'RequestDetails':
        return payload.RequestId;
      case 'ShowEdiyah':
        return payload.AMOUNT;
      case 'ShowGroup':
        return null;
      case 'family-missions-action':
        this.navigation.navigate(
          PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DETAILS,
          {id: payload?.data?.MissionId}
        );
        return null;
      case 'family-missions-delete-action':
        ['EXTERNAL_FAMILY', 'FAMILY'].includes(UserTierDetails.code)
          ? this.navigation.navigate(
              PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD
            )
          : null;
        return null;
      default:
        return null;
    }
  }

  LayoutAnimation(
    animationType: 'easeInEaseOut' | 'spring',
    noScrollView = false
  ) {
    try {
      switch (animationType) {
        case 'easeInEaseOut':
          LayoutAnim.configureNext({
            duration: 200,
            create: {
              type: LayoutAnim.Types.easeInEaseOut,
              property: LayoutAnim.Properties.opacity,
            },
            update: {type: LayoutAnim.Types.easeInEaseOut},
          });
          break;
        case 'spring':
          if (noScrollView) {
            LayoutAnim.configureNext(LayoutAnim.Presets.spring);
          } else {
            LayoutAnim.configureNext({
              duration: 300,
              create: {
                type: LayoutAnim.Types.spring,
                property: LayoutAnim.Properties.opacity,
              },
              update: {type: LayoutAnim.Types.spring},
            });
          }
          break;
      }
    } catch (e) {
      console.error('LayoutAnimation', e);
    }
  }

  CreditCardTransactionType(type) {
    let exp;
    if (type.CreditDebit === 'D') {
      exp = i18n.t('cards.income');
    } else {
      exp = i18n.t('cards.expense');
    }

    // item category
    // Purchase Code : 0001, 0002, 0003, 0004, 0007, 0008, 0071, 0072, 0073, 0074, 0075, 0076, 0077, 0078, 0079, 0080, 0081, 0082
    // ECOMM Code: 0083, 0084, 0085, 0086, 0087, 0088, 0089, 0090, 0091, 0092
    // ATM: 0023, 0024, 0025, 0026, 0029, 0030
    let Merchant = type.CardAcceptorLocation?.split('~');
    if (Merchant !== undefined) {
      if (Merchant.length > 1) {
      } else {
        Merchant = type.CardAcceptorLocation?.split(' ');
      }
      Merchant = Merchant[0];
    }

    if (
      [
        '0001',
        '0003',
        '0007',
        '0071',
        '0073',
        '0075',
        '0077',
        '0079',
        '0081',
      ].indexOf(type.ItemCategory.CategoryCode) > -1
    ) {
      return {
        header: Merchant,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.posPurchase')},
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,
            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: Merchant + ' ' + i18n.t('cards.posPurchase'),
            message: '',
          }),
      };
    } else if (
      [
        '0002',
        '0004',
        '0008',
        '0072',
        '0074',
        '0076',
        '0078',
        '0080',
        '0082',
      ].indexOf(type.ItemCategory.CategoryCode) > -1
    ) {
      return {
        header: Merchant,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.posPurchaseReversal'),
          },
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: Merchant + ' ' + i18n.t('cards.posPurchaseReversal'),
          }),
      };
    } else if (['0005', '0009'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: Merchant,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: 'Purchase Refund'},
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          //   {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },

          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: Merchant + ' ' + i18n.t('Purchase Refund'),
          }),
      };
    } else if (['0006', '0010'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: Merchant,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.purchaseRefundReversal'),
          },
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },

          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: Merchant + ' ' + i18n.t('cards.purchaseRefundReversal'),
          }),
      };
    } else if (
      ['0083', '0085', '0087', '0089', '0091'].indexOf(
        type.ItemCategory.CategoryCode
      ) > -1
    ) {
      return {
        header: Merchant,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.onlinePurchase')},
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: Merchant + ' ' + i18n.t('cards.onlinePurchase'),
          }),
      };
    } else if (
      ['0084', '0086', '0088', '0090', '0092'].indexOf(
        type.ItemCategory.CategoryCode
      ) > -1
    ) {
      return {
        header: Merchant,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.onlinePurchaseReversal'),
          },
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: Merchant + ' ' + i18n.t('cards.onlinePurchaseReversal'),
          }),
      };
    } else if (
      ['0011', '0013', '0023', '0025', '0027', '0029'].indexOf(
        type.ItemCategory.CategoryCode
      ) > -1
    ) {
      return {
        header: `${i18n.t('cards.atm')} ${type.TerminalCode}`,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.cashWithdraw')},
          {label: 'ATM Code', value: type.TerminalCode},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type:
              `${i18n.t('cards.atm')} ${type.TerminalCode}` +
              ' ' +
              i18n.t('cards.cashWithdraw'),
          }),
      };
    } else if (
      ['0012', '0014', '0024', '0026', '0028', '0030'].indexOf(
        type.ItemCategory.CategoryCode
      ) > -1
    ) {
      return {
        header: `${i18n.t('cards.atm')} ${type.TerminalCode}`,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.cashWithdrawReversal'),
          },
          {label: 'ATM Code', value: type.TerminalCode},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type:
              `${i18n.t('cards.atm')} ${type.TerminalCode}` +
              ' ' +
              i18n.t('cards.cashWithdrawReversal'),
          }),
      };
    } else if (
      ['0015', '0017', '0097'].indexOf(type.ItemCategory.CategoryCode) > -1
    ) {
      return {
        header: i18n.t('cards.acceptedDisputeIncome'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.chargeBack')},
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type:
              i18n.t('cards.acceptedDisputeIncome') +
              ' ' +
              i18n.t('cards.chargeBack'),
          }),
      };
    } else if (
      ['0016', '0018', '0098'].indexOf(type.ItemCategory.CategoryCode) > -1
    ) {
      return {
        header: i18n.t('cards.acceptedDisputeIncomeIncome'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.chargeBackReversal'),
          },
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type:
              i18n.t('cards.acceptedDisputeIncomeIncome') +
              ' ' +
              i18n.t('cards.chargeBackReversal'),
          }),
      };
    } else if (['0037'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: `${type.TransactionAmount.Currency.AlphaCode} ${i18n.t(
          'cards.loading'
        )}`,
        icon: type.TransactionAmount.Currency.AlphaCode,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.accountLoading')},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.loadedAccount'),
            value: `${type.TransactionAmount.Currency.AlphaCode} ${i18n.t(
              'cards.account'
            )}`,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: `${type.TransactionAmount.Currency.AlphaCode} ${i18n.t(
              'cards.loading'
            )}`,
          }),
      };
    } else if (['0038'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: `${i18n.t('cards.reversalOf')} ${
          type.TransactionAmount.Currency.AlphaCode
        } ${i18n.t('cards.loading')}`,
        icon: type.TransactionAmount.Currency.AlphaCode,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.accountLoadingReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.loadedAccount'),
            value: `${type.TransactionAmount.Currency.AlphaCode} ${i18n.t(
              'cards.account'
            )}`,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: `${i18n.t('cards.reversalOf')} ${
              type.TransactionAmount.Currency.AlphaCode
            } ${i18n.t('cards.loading')}`,
          }),
      };
    } else if (['0039'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: `${type.TransactionAmount.Currency.AlphaCode} ${i18n.t(
          'cards.unloading'
        )}`,
        icon: type.TransactionAmount.Currency.AlphaCode,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.accountUnloading'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},

          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.unloadedAccount'),
            value: `${type.TransactionAmount.Currency.AlphaCode} ${i18n.t(
              'cards.account'
            )}`,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: `${type.TransactionAmount.Currency.AlphaCode} ${i18n.t(
              'cards.unloading'
            )}`,
          }),
      };
    } else if (['0040'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: `${i18n.t('cards.reversalOf')} ${
          type.TransactionAmount.Currency.AlphaCode
        } ${i18n.t('cards.unloading')}`,
        icon: type.TransactionAmount.Currency.AlphaCode,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.accountUnloadingReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},

          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.unloadedAccount'),
            value: `${type.TransactionAmount.Currency.AlphaCode}  ${i18n.t(
              'cards.account'
            )}`,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: `${i18n.t('cards.reversalOf')} ${
              type.TransactionAmount.Currency.AlphaCode
            } ${i18n.t('cards.unloading')}`,
          }),
      };
    } else if (['0043', '0045'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.cardIssuanceFee'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.cardIssuance')},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cardIssuanceFee'),
          }),
      };
    } else if (['0044', '0046'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.reversalOfCardIssuanceFee'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.cardIssuanceReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.reversalOfCardIssuanceFee'),
          }),
      };
    } else if (['0057', '0059'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.cardRenewalFees'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.cardRenewal')},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cardRenewalFees'),
          }),
      };
    } else if (['0058', '0060'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.cardRenewalFeesReversal'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.cardRenewalReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cardRenewalFeesReversal'),
          }),
      };
    } else if (['0061'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.falseDisputeFees'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.falseDispute')},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.falseDisputeFees'),
          }),
      };
    } else if (['0062'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.falseDisputeFeesReversal'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.falseDisputeReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.falseDisputeFeesReversal'),
          }),
      };
    } else if (
      ['0019', '0021', '0031', '0033', '0099'].indexOf(
        type.ItemCategory.CategoryCode
      ) > -1
    ) {
      return {
        header: i18n.t('cards.representment'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.chargeBackRepresentment'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.chargeBackRepresentment'),
          }),
      };
    } else if (
      ['0020', '0022', '0032', '0034', '0100'].indexOf(
        type.ItemCategory.CategoryCode
      ) > -1
    ) {
      return {
        header: i18n.t('cards.representmentReversal'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.chargeBackRepresentmentReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.chargeBackRepresentmentReversal'),
          }),
      };
    } else if (
      ['0047', '0049', '0051', '0053'].indexOf(type.ItemCategory.CategoryCode) >
      -1
    ) {
      return {
        header: i18n.t('cards.cardReplacementFees'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.cardReplacement')},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cardReplacementFees'),
          }),
      };
    } else if (
      ['0048', '0050', '0052', '0054'].indexOf(type.ItemCategory.CategoryCode) >
      -1
    ) {
      return {
        header: i18n.t('cards.reversalOfCardReplacmentFee'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.cardRenewalReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.reversalOfCardReplacmentFee'),
          }),
      };
    } else if (['0101'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.cashBack'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.cashBack')},
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cashBack'),
          }),
      };
    } else if (['0102'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.cashBackReversal'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.cashBackReversal'),
          },
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cashBackReversal'),
          }),
      };
    } else if (['0063'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: `${type.TransactionAmount.Currency.CurrCode} ${i18n.t(
          'cards.cashBackReversal'
        )}`,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.cashBackReversal'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },

          {
            label: i18n.t('cards.activatedCurrency'),
            value: type.TransactionAmount.Currency.CurrCode,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: `${type.TransactionAmount.Currency.CurrCode} ${i18n.t(
              'cards.cashBackReversal'
            )}`,
          }),
      };
    } else if (['0064'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: `${type.TransactionAmount.Currency.CurrCode} ${i18n.t(
          'cards.activationReversal'
        )}`,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.reversalOfActivatingNewCurrency'),
          },
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },

          {
            label: i18n.t('cards.activatedCurrency'),
            value: type.TransactionAmount.Currency.CurrCode,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: `${type.TransactionAmount.Currency.CurrCode} ${i18n.t(
              'cards.activationReversal'
            )}`,
          }),
      };
    } else if (['0095'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.cardOverdraftDebit'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {
            label: i18n.t('cards.type'),
            value: i18n.t('cards.cardOverdraftDebit'),
          },
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cardOverdraftDebit'),
          }),
      };
    } else if (['0096'].indexOf(type.ItemCategory.CategoryCode) > -1) {
      return {
        header: i18n.t('cards.cardOverDraft'),
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.cardOverDraft')},
          {label: i18n.t('cards.merchantName'), value: Merchant},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: i18n.t('cards.cardOverDraft'),
          }),
      };
    } else {
      return {
        header: type.CardAcceptorName
          ? type.CardAcceptorName
          : type.Description,
        tLogID: type.TlogId,
        ClaimId: type.ClaimId,
        details: [
          {label: i18n.t('cards.type'), value: i18n.t('cards.purchases')},
          {label: i18n.t('cards.category'), value: exp},
          {label: i18n.t('cards.refrenceNumber'), value: type.ReferenceCode},
          {label: i18n.t('cards.date'), value: type.TransactionDateTime},
          // {label: i18n.t('cards.cardType'), value: 'Virtual or Physical'},
          {
            label: i18n.t('cards.amount'),
            value:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
          },
          {
            label: i18n.t('cards.cardEndingWith'),
            value: type.ResponseCardIdentifier.MaskedPan,
          },
          // {label: 'Fees in SAR', value: ''},
          // {label: 'VAT in SAR', value: ''},
        ],
        sharedMessage: (name) =>
          this.ShareTransaction({
            name: name,

            reference: type.ReferenceCode,
            amount:
              this.MoneyFormat(type.TransactionAmount?.Amount) +
              ' ' +
              type.TransactionAmount.Currency.AlphaCode,
            date: type.TransactionDateTime,
            type: type.CardAcceptorName,
          }),
      };
    }
  }

  ColorCode(cardStatus: string): string {
    const {AppStylesV2} = useTheme();
    switch (cardStatus) {
      // case '03' || '04' || '05' || '07' || '08' || '23' || '24' || '30' || '06':
      case '00':
        return AppStylesV2.content_positive;
      default:
        return AppStylesV2.content_negative;
    }
  }

  SendWhatsappMessage(phone: string, message: string): void {
    Linking.openURL(`whatsapp://send?text=${message}&phone=${phone}`);
  }

  PasscodeValidation(passcode: string): boolean {
    //check same number
    const sequenceCheck = '01234567890123457898765432109876543210';
    const sameNumRegExp = new RegExp('^([0-9])\\1*$');
    return (
      sameNumRegExp.test(passcode) === false &&
      sequenceCheck.indexOf(passcode) === -1
    );
  }

  search(cardsListDetail, accountDetailsList) {
    // const cardsListDetail = [];
    // const accountDetailsList = [];
    const cardsListLinked: any = [];
    cardsListDetail.map((singleCard) => {
      const linkedAccountsList = singleCard.LinkedAccountsList.map(
        (account) => {
          const cardAccountDetails = _.find(accountDetailsList, (x) => {
            return (
              x.AccountDetails.AccountNumber ===
              account.AccountIdentifier.AccountNumber
            );
          });
          // account.cardDetails = cardAccountDetails;
          cardsListLinked.push({singleCard, cardAccountDetails});
          return account;
        }
      );
      singleCard.accounts = linkedAccountsList;
      return singleCard;
    });
  }

  GetCurrencyFlag(currency: string): string {
    switch (currency) {
      case 'SAR':
        return 'SA';
      case 'USD':
        return 'US';
      case 'GBP':
        return 'CK';
      case 'AED':
        return 'AE';
      case 'EUR':
        return 'EU';
      default:
        return 'SA';
    }
  }

  GetCardStatus(status: string) {
    switch (status) {
      case '00':
        return i18n.t('cards.active');
      case '01':
        return i18n.t('cards.pinTriesExceeded');
      case '02':
        return i18n.t('cards.notYetIssued');
      case '03':
        return i18n.t('cards.cardExpired');
      case '04':
        return i18n.t('cards.lost');
      case '05':
        return i18n.t('cards.stolen');
      case '06':
        return i18n.t('cards.customerClose');
      case '07':
        return i18n.t('cards.bankCancel');
      case '08':
        return i18n.t('cards.fraud');
      case '09':
        return i18n.t('cards.damagedStatus');
      case '20':
        return i18n.t('cards.pendingIssuance');
      case '21':
        return i18n.t('cards.cardExtracted');
      case '22':
        return i18n.t('cards.extractionFailed');
      case '23':
        return i18n.t('cards.failedPrintingBulk');
      case '24':
        return i18n.t('cards.failedPrintingInst');
      case '30':
        return i18n.t('cards.pendingActivation');
      case '50':
        return i18n.t('cards.safeBlock');
      case '51':
        return i18n.t('cards.temporaryBlock');
    }
  }

  AddToAppleWallet(name, cardSuffix, withExecute: boolean, callback): boolean {
    if (this.IsIOS() === false) {
      callback(false);
      return false;
    }
    NativeModules.AppleWallet.CheckAvailability((result: boolean) => {
      if (result === false) {
        callback(false);
        return;
      } else {
        if (withExecute === false) {
          callback(true);
          return;
        }
      }
      NativeModules.AppleWallet.Initiate(name, cardSuffix, callback);
    });
  }

  ConfirmAddToAppleWallet(
    activationData: string,
    encryptedPassData: string,
    wrappedKey?: string,
    ephemeralPublicKey?: string,
    cb?: any
  ) {
    NativeModules.AppleWallet.ConfirmRequest(
      activationData,
      encryptedPassData,
      wrappedKey,
      ephemeralPublicKey,
      (result) => {
        if (cb) {
          console.error('AddToAppleWallet: ', result);
          cb?.();
        }
      }
    );
  }

  ChatConvertTime = (time) => {
    const momentDate = moment(time).locale('en');
    const currentDate = moment();
    return moment(momentDate).calendar(null, {
      lastDay: `[${i18n.t('general.yesterday')}]`,
      sameDay: 'h:mm a',
      nextDay: `[${i18n.t('general.tomorrow')}]`,
      sameWeek: 'DDDD',
      lastWeek: 'MMM D',
      sameYear: 'MMM D',
      sameMonth: 'MMM D',
      lastMonth: 'MMM D',
      sameElse: momentDate.isSame(currentDate, 'year') ? 'MMM D' : 'MMM D,YYYY',
    });
  };
  MagentoSearchParser = (
    search: {fieldName: string; condition?: string; value: string}[]
  ) => {
    const searchResult = {
      filterGroups: search.map((x) => {
        return {
          filters: [
            {
              field: x.fieldName,
              conditionType: x.condition ? x.condition : undefined,
              value: x.value,
            },
          ],
        };
      }),
    };
    return this.Base64Converter(JSON.stringify(searchResult));
  };

  HandleChangingAmount(value, preValue) {
    const numberReg = new RegExp('^[0-9]*\\.?[0-9]*$');
    const valid = numberReg.test(value);
    const validPre = numberReg.test(preValue);
    if (value === '') {
      return '';
    }

    if (valid === false) {
      if (validPre) {
        return preValue;
      } else {
        return preValue.substring(0, preValue.length - 1);
      }
    }
    if (
      value.indexOf('.') === value.lastIndexOf('.') ||
      value.indexOf('.') === -1
    ) {
      if (value.indexOf('.') !== -1) {
        const arrayOfValues = value.split('.');
        return arrayOfValues[0] + '.' + arrayOfValues[1].substring(0, 2);
      }
      return value;
    }

    return preValue;
  }

  getPendingDetails(item) {
    let showData = [
      {
        key1: i18n.t('transactions.type'),
        value1: i18n.t(
          `general.transactionRequestType.${item?.transactionRequestType}`
        ),
      },
      {
        key1: i18n.t('transactions.referenceNumber'),
        value1: item.transactionReferenceId,
      },
      {
        key1: i18n.t('transactions.date'),
        value1: item.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`
        ),
      },
      {
        key1: `${i18n.t('transactions.amountIn')}`,
        value1: Util.Functions.MoneyFormat(item.amount.value),
      },
      {
        key1: i18n.t('transactions.cardEndingWith'),
        value1: `${item.maskedPAN}`,
      },
      ...(item.cashbackDetails
        ? [
            {
              key1: i18n.t('cards.cashBack'),
              value1: `${item.cashbackDetails?.cashbackAmount.value} ${item.cashbackDetails?.cashbackAmount.currency}`,
            },
            {
              key1: i18n.t('transactions.category'),
              value1: i18n.t('transactions.CREDIT'),
            },
          ]
        : [
            {
              key1: i18n.t('transactions.category'),
              value1: i18n.t('transactions.Debit'),
            },
          ]),
    ];
    return showData;
  }

  getCashbackDetails(item) {
    let showData = [
      {
        key1: i18n.t('transactions.type'),
        value1: i18n.t('transactions.cashback'),
      },
      {
        key1: i18n.t('transactions.referenceNumber'),
        value1: item.transactionReferenceId,
      },
      {
        key1: i18n.t('transactions.category'),
        value1: i18n.t('transactions.income'),
      },
      {
        key1: i18n.t('transactions.date'),
        value1: item.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`
        ),
      },
      {
        key1: `${i18n.t('transactions.amountIn')}`,
        value1: item?.cashbackDetails?.amt?.value
          ? this.MoneyFormat(item?.cashbackDetails?.amt?.value)
          : 0,
      },
    ];
    return showData;
  }

  TierValidator(action: () => {}) {
    const {UserWallets}: ReducerTypes = RootReducer.getState();
    if (UserWallets?.[0]?.tier === Util.Constants.TIERS_LIST.A) {
      this.navigation.navigate(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
      return;
    }
    action();
  }

  ConvertDigitsToArabic = (value: string) => {
    let english = ""
    const arabicToEnglish = {
      "٠": "0",
      "١": "1",
      "٢": "2",
      "٣": "3",
      "٤": "4",
      "٥": "5",
      "٦": "6",
      "٧": "7",
      "٨": "8",
      "٩": "9",
      "٫": "."
    } 

    for (let i = 0; i < value.length; i++) {
      const char = value.charAt(i);
      english += arabicToEnglish[char] || char;
    }
    return english || value;
  };

  ConvertArabicNumberToEnglish = (value: string) => {
    let e = '٠'.charCodeAt(0);
    return value.replace(/[٠-٩٫]/g, function (t) {
      if (t === '٫') {
        return '.';
      } else {
        return t.charCodeAt(0) - e;
      }
    });
  };

  profileImageBase64 = async (imagePath: string, strapiToken: string) => {
    const fs = RNFetchBlob.fs;
    let file: any = null;
    // const savedImage = await AsyncStorage.getItem(
    //   Util.Constants.ASYNC_STORAGE_KEYS.PROFILE_IMAGE_64,
    // );
    // if (savedImage && imagePath) {
    //   let oldImageObj = JSON.parse(savedImage);
    //   if (oldImageObj?.imagePath === imagePath) {
    //     return oldImageObj?.base64;
    //   }
    // }
    if (imagePath) {
      try {
        // const link = await RNFetchBlob.config({
        //   fileCache: true,
        // })
        //   .fetch('GET', `${Env.BASE_URL_STRIP_1}/uploads/small_${imagePath}`, {
        //     strapi_token: strapiToken,
        //   })
        //   .then((resp) => {
        //     file = resp.path();
        //     return resp.readFile('base64');
        //   })
        //   .then(async (base64Data) => {
        //     const base64link = `data:image;base64,${base64Data}`;
        //     // await AsyncStorage.setItem(
        //     //   Util.Constants.ASYNC_STORAGE_KEYS.PROFILE_IMAGE_64,
        //     //   JSON.stringify({
        //     //     base64: base64link,
        //     //     imagePath: imagePath,
        //     //   }),
        //     // );
        //     // remove the file from storage
        //     await fs.unlink(file);
        //     return base64link;
        //   });
        // return link;
      } catch (e) {
        console.error('error caught', e);
        return null;
      }
    }
  };
  dateDifference = (expiryDate) => {
    let date2 = new Date();
    const _MS_PER_DAY = 1000 * 60 * 60 * 24;
    let date = new Date(expiryDate);
    // Discard the time and time-zone information.
    const utc1 = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const utc2 = Date.UTC(
      date2.getFullYear(),
      date2.getMonth(),
      date2.getDate()
    );
    return Math.floor((utc1 - utc2) / _MS_PER_DAY);
  };
  getMerchantDistance = async (lat: any, long: any) => {
    if (lat == null) {
      lat = 0;
    }
    if (long == null) {
      long = 0;
    }
    return new Promise((resolve) => {
      Geolocation.getCurrentPosition(
        (position) => {
          let initialPosition = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            latitudeDelta: 0.025,
            longitudeDelta: 0.025,
          };
          let distance = getDistance(
            {
              latitude: initialPosition.latitude,
              longitude: initialPosition.longitude,
            },
            {latitude: lat, longitude: long}
          );
          distance = distance / 1000;
          let dis = '' + parseFloat(distance.toFixed(1));
          return resolve(dis);
        },
        (error) => Alert.alert(error.message),
        {timeout: 30000}
      );
    });
  };
  isFeatureAccessible = (routeName, featureFlag) => {
    const {UserTierDetails, FamilyPermissions, UserWallets} =
      RootReducer.getState() as unknown as ReducerTypes;
    if (
      routeName === MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE &&
      !FamilyPermissions.MARKETPLACE &&
      UserWallets[0].tier &&
      [
        Util.Constants.TIERS_LIST.FAMILY,
        Util.Constants.TIERS_LIST.ARB,
      ].includes(UserWallets[0].tier)
    )
      return false;
    if (routeName && featureFlag && typeof featureFlag === 'object') {
      const feature = _.find(
        featureFlag,
        ({stackName}) =>
          stackName && _.isArray(stackName) && stackName.includes(routeName)
      );
      if (
        feature &&
        (!feature.enabled ||
          !feature.availableFor?.includes(UserTierDetails.code))
      ) {
        return false;
      }
    }
    return true;
  };
  isConditionMet = (operator, targetValue, currentValue) => {
    switch (operator) {
      case 'equal':
        return currentValue == targetValue;
      case 'notEqual':
        return currentValue !== targetValue;
      case 'in':
        return (
          Array.isArray(targetValue) && targetValue.includes(`${currentValue}`)
        );
      case 'notIn':
        return (
          Array.isArray(targetValue) && !targetValue.includes(`${currentValue}`)
        );
      case 'between':
        return (
          Array.isArray(targetValue) &&
          targetValue.length === 2 &&
          typeof currentValue === 'number' &&
          currentValue >= targetValue[0] &&
          currentValue <= targetValue[1]
        );
      case 'contains':
        return (
          typeof currentValue === 'string' && currentValue.includes(targetValue)
        );
      case 'notContain':
        return (
          typeof currentValue === 'string' &&
          !currentValue.includes(targetValue)
        );
      default:
        return false;
    }
  };

  validateFeatureConditions = (featureFlag) => {
    const validationRules = featureFlag?.reduxValidations;
    if (!validationRules) {
      return true;
    }
    const state = RootReducer.getState();
    for (const reduxKey of Object.keys(validationRules)) {
      const stateObject = state?.[reduxKey];
      if (!stateObject) {
        continue;
      }

      for (const rule of validationRules[reduxKey]) {
        const {key, opertor, value} = rule;
        if (!this.isConditionMet(opertor, value, stateObject[key])) {
          return false;
        }
      }
    }
    return true;
  };
  //Check if an item/ui elment/ component/ navigation item etc is to be shown or not.
  // Based on XMP response inside ReduxState.BlockedItems
  IsItemEntitled = (pageKey: string) => {
    const {UserTierDetails}: ReducerTypes = RootReducer.getState();
    const featureFlags = Util.RemoteConfig.getFeatureFlags();
    const featureFlag = featureFlags[pageKey];
    if (featureFlag?.enabled === false) {
      return {entitled: false, ...featureFlag};
    } else if (
      featureFlag?.availableFor &&
      !_.includes(featureFlag?.availableFor, UserTierDetails.code)
    ) {
      return {entitled: false, ...featureFlag};
    }
    try {
      if (featureFlag?.whiteList && featureFlag.whiteList.length > 0) {
        const state = RootReducer.getState();
        const userDetails = state?.UserDetails;
        if (
          userDetails?.mobile &&
          !featureFlag.whiteList.includes(userDetails.mobile)
        ) {
          return {entitled: false, ...featureFlag};
        }
        return {entitled: true, ...featureFlag};
      }
    } catch (e) {
      console.error('IsItemEntitled whiteList error', e);
    }
    return {
      entitled: this.validateFeatureConditions(featureFlag),
      ...featureFlag,
    };
  };
  Resolve = (path, obj) => {
    return path?.split('.').reduce(function (prev, curr) {
      return prev ? prev[curr] : null;
    }, obj || self);
  };

  //returns 0: Morning, 1: afternon, 2: Night
  RatingPopup = () => {
    return new Promise((resolve) => {
      try {
        const isAvailable = InAppReview.isAvailable();
        if (isAvailable) {
          InAppReview.RequestInAppReview().then((appeared) => {
            resolve(appeared === 'true');
          });
        } else {
          resolve(false);
        }
      } catch (e) {
        resolve(false);
      }
    });
  };
  MoneyGramLabeling = (deliveryOption: any, deliveryOptionName: string) => {
    switch (deliveryOption) {
      case 'WILL_CALL':
        return i18n.t('beneficiaries.WILL_CALL');
      default:
        return deliveryOptionName;
    }
  };

  MccIcons = (mccCode: any) => {
    let code = parseInt(mccCode);

    if (code > 3500 && code < 3839) {
      code = 3500;
    }
    if (code > 2999 && code < 3303) {
      code = 2999;
    }
    if (code > 3350 && code < 3442) {
      code = 3350;
    }

    switch (code) {
      case 5812:
      case 5814:
        return {
          label: 'Restaurants & Coffee',
          bgColor: '#C33A6E',

          icon: 'RestaurantsCoffee',
        };
      case 5411:
      case 5499:
      case 5309:
      case 5651:
      case 5331:
      case 5611:
      case 5661:
      case 5311:
      case 5310:
        return {
          label: 'Grocery Stores and Supermarkets',
          bgColor: '#A11E22',
          icon: 'GroceryStoresandSupermarkets',
        };
      case 5541:
      case 5542:
        return {label: 'Gas Station', bgColor: '#DF6747', icon: 'GasStation'};
      case 3500:
        return {
          label: 'Lodging – Hotels, Motels, Resorts',
          bgColor: '#E8A631',
          icon: 'Lodging',
        };
      case 7011:
        return {
          label: 'Lodging – Hotels, Motels, Resorts',
          bgColor: '#E8A631',
          icon: 'Lodging',
        };
      case 2999:
      case 4511:
      case 3026:
      case 4722:
        return {
          label: 'Airlines and Air Carriers',
          bgColor: '#37AFA9',
          icon: 'Airlines',
        };
      case 7512:
      case 7519:
      case 7513:
      case 3350:
      case 4121:
      case 4789:
      case 7523:
        return {
          label: 'Car Rental Agencies',
          bgColor: '#21A786',
          icon: 'CarRental',
        };

      case 5912:
      case 5122:
        return {
          label: 'Drug Stores and Pharmacies',
          bgColor: '#0D7375',
          icon: 'Pharmacies',
        };
      case 8062:
      case 8011:
      case 8071:
        return {
          label: 'Hospital & Medical center',
          bgColor: '#2097C2',
          icon: 'Hospital',
        };
      case 2741:
      case 5192:
      case 5942:
      case 5943:
      case 5978:
      case 7338:
        return {label: 'Book Stores', bgColor: '#195174', icon: 'BookStores'};
      case 5732:
      case 5734:
      case 7394:
      case 5815:
        return {
          label: 'Electronics Stores',
          bgColor: '#8433A0',
          icon: 'ElectronicsStores',
        };
      case 7832:
        return {label: 'Cinema Theaters', bgColor: '#BB9878', icon: 'Cinema'};
      //.......From here
      case 7210:
      case 5399:
      case 5172:
        return {
          label: 'LAUNDRY, CLEANING AND GARMENT SERVICES',
          bgColor: '#0D9699',
          icon: 'CleanAndBubble',
        };
      case 4900:
        return {label: 'Utilities', bgColor: '#8433A0', icon: 'Utilities'};
      case 4814:
        return {label: 'Telecom', bgColor: '#C33A6E', icon: 'Telecom'};
      case 7230:
        return {
          label: 'Saloons & Barber Shops',
          bgColor: '#DF6747',
          icon: 'Salon',
        };
      case 4214:
        return {
          label: 'Food Order & Reservations',
          bgColor: '#C33A6E',
          icon: 'Handholding',
        };

      case 7997:
      case 7399:
        return {label: 'GYMs', bgColor: '#21A786', icon: 'Gym'};
      case 5945:
        return {label: 'Toy Stores', bgColor: '#0D7375', icon: 'ToyStore'};
      case 5441:
        return {
          label: 'Desert & Sweet Shops',
          bgColor: '#195174',
          icon: 'SweetAndDessert',
        };
      case 6540:
        return {
          label: 'Other Wallets',
          bgColor: '#3344A0',
          icon: 'OtherWallet',
        };
      case 8398:
        return {
          label: 'Charity Organizations',
          bgColor: '#19689E',
          icon: 'Charities',
        };
      default:
        return null;
    }
  };

  //returns if Morning, Evening or Night
  getTimeOfDay = () => {
    const now = moment().hour();
    if (now < 5 || now > 16) {
      return 2;
    } else if (now > 11 && now < 17) {
      return 1;
    } else {
      return 0;
    }
  };

  cacheThemeImages = async (theme, strapiToken: string) => {
    if (!theme) {
      return undefined;
    }

    const fetchAndSave = async (key, image) => {
      let file: any = null;
      try {
        const link = await RNFetchBlob.config({
          fileCache: true,
        });
        // .fetch('GET', Env.BASE_URL_STRIP_1 + image.url, {
        //   strapi_token: strapiToken,
        // })
        // .then((resp) => {
        //   file = resp.path();
        //   return resp.readFile('base64');
        // })
        // .then(async (base64Data) => {
        //   const base64link = `data:image;base64,${base64Data}`;
        //   await AsyncStorage.setItem(
        //     key,
        //     JSON.stringify({
        //       base64: base64link,
        //       url: image.url,
        //     })
        //   );
        //   // remove the file from storage
        //   await fs.unlink(file);
        //   return base64link;
        // });
        return link;
      } catch (e) {
        console.error('error caught', e);
        return null;
      }
    };

    const fs = RNFetchBlob.fs;
    const promises = [];

    if (theme.header?.bgImage) {
      promises.push(fetchAndSave('header', theme.header.bgImage));
    }

    if (theme.splash?.bgImage) {
      promises.push(fetchAndSave('splash', theme.splash.bgImage));
    }

    for (const [index, value] of theme.headers?.entries()) {
      if (value.bgImage) {
        promises.push(fetchAndSave('header' + index, value.bgImage));
      }
    }

    for (const [index, value] of theme.splashes?.entries()) {
      if (value.bgImage) {
        promises.push(fetchAndSave('splash' + index, value.bgImage));
      }
    }

    // Executeeeeeeeeee
    await Promise.all(promises);
  };

  returnSplitExpenseDisplayedContactNumber(
    mobile: string,
    alternativeName: string
  ): string {
    const {OptimizedContacts} = RootReducer.getState();
    let newName;
    const contact =
      OptimizedContacts !== undefined ? OptimizedContacts[mobile] : undefined;
    newName =
      contact !== undefined
        ? contact
        : alternativeName?.split(' ').length > 1
          ? alternativeName?.split(' ')[0] +
            ' ' +
            alternativeName?.split(' ')[alternativeName.split(' ').length - 1]
          : alternativeName?.split(' ')[0];

    return newName;
  }

  isWaitingForNGOAcceptance(orderStatus) {
    return (
      orderStatus === Util.Constants.ORDER_STATUS.WATITING_FOR_NGO_ACCEPTANCE
    );
  }

  isNGOAccepted(orderStatus) {
    return orderStatus === Util.Constants.ORDER_STATUS.NGO_ACCEPTED;
  }

  isWaitingForAcceptance(orderStatus) {
    return orderStatus === Util.Constants.ORDER_STATUS.WATITING_FOR_ACCEPTANCE;
  }

  isCanceledNGOOrder(orderStatus) {
    return (
      orderStatus === Util.Constants.ORDER_STATUS.CANCELED ||
      orderStatus === Util.Constants.ORDER_STATUS.CANCELLED
    );
  }

  isCanceledOrder(orderStatus) {
    return orderStatus === Util.Constants.ORDER_STATUS.CANCELED;
  }

  isPreparationdOrder(orderStatus) {
    return orderStatus === Util.Constants.ORDER_STATUS.PREPARATION;
  }

  isPendingNGOOrder(orderStatus) {
    return orderStatus === Util.Constants.ORDER_STATUS.PENDING;
  }

  isPreparationNGOOrder(orderStatus) {
    return orderStatus === Util.Constants.ORDER_STATUS.PAID;
  }

  IsFeatureDisabled = (featureFlags: any, pageKey) => {
    if (featureFlags && pageKey) {
      switch (pageKey) {
        case Util.Constants.ITEM_ENTITLEMENTS.CREATE_NEW_CARD:
          return !featureFlags.ISSUE_CARD;

        case Util.Constants.ITEM_ENTITLEMENTS.SHOP_CONTAINER:
        case Util.Constants.ITEM_ENTITLEMENTS.SHOP_DIGITAL_PRODUCTS:
          return !featureFlags.MARKETPLACE;

        case Util.Constants.ITEM_ENTITLEMENTS.SHOP_FOOD_PICKUP:
        case Util.Constants.ITEM_ENTITLEMENTS.PAY_ACTIVITIES:
        case Util.Constants.ITEM_ENTITLEMENTS.PAY_OTHER_WALLET:
        case Util.Constants.ITEM_ENTITLEMENTS.TRANSFER_CONTAINER:
        case Util.Constants.ITEM_ENTITLEMENTS.PAY_QR:
          return !featureFlags.SPENDING;
        case Util.Constants.ITEM_ENTITLEMENTS.EIDIYA_2025: {
          const isUserActive =
            RootReducer.getState().UserDetails.checkUserStatus ===
            Util.Constants.USER_STATUS.ACTIVE;
          return !isUserActive;
        }
      }
    }
    return false;
  };

  fetchRemoteConfig = async () => {
    //setConfigureation
    const remoteConfigInstance = getRemoteConfig();
    try {
      await setConfigSettings(remoteConfigInstance, {minimumFetchIntervalMillis: 0});
    } catch (e) {
      console.error('Failed to set configuration for Remote Config', e);
    }
    //setDefault
    try {
      const defaultConfig = {registrationFlow: 'A', loginSlogan: 'B'};
      await setDefaults(remoteConfigInstance, defaultConfig);
    } catch (e) {
      console.error('Failed to set defaults value Remote Config', e);
    }
    //fetch&activate
    try {
      return fetchAndActivate(remoteConfigInstance)
        .then((fetchedRemotely) => {
          try {
            const environments = remoteConfigUtil.getEnvironmentsConfig();
            AppContext.put(
              Util.Constants.ASYNC_STORAGE_KEYS.ENVIRONMENTS_DATA,
              environments,
              true
            );
            Env.init(environments);
          } catch (error) {
            console.error('Error initializing environments config', error);
          }
          const SPLASH_CONFIG =
            Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SPLASH_CONFIG;
          if (!fetchedRemotely) {
            return;
          }
          try {
            remoteConfigUtil.getSSLPinningConfig();
            const remoteSpalsh = remoteConfigUtil.getSplashConfig();
            if (
              remoteSpalsh &&
              remoteSpalsh?.url &&
              remoteSpalsh?.durationInMS > 100
            ) {
              AppContext.put(SPLASH_CONFIG, remoteSpalsh, true);
            } else {
              AppContext.delete(SPLASH_CONFIG, true);
            }

            if (shouldRefreshTheme()) {
              deleteStoredThemes();
              initTheme();
            }
          } catch (error) {
            AppContext.delete(SPLASH_CONFIG, true);
          }
        });
    } catch (e) {
      console.error('Error Fetching Remote Config', e);
    }
  };

  refreshConfig = async () => {
    try {
      const remoteConfigInstance = getRemoteConfig();
      await fetchAndActivate(remoteConfigInstance);
    } catch (e) {
      console.error('Error Re-Fetching Remote Config: ', e);
    }
  };

  getRemoteValue = (key) => {
    const remoteConfigInstance = getRemoteConfig();
    return getRemoteValue(remoteConfigInstance, key).asString();
  };

  ShareImage = (
    title: string,
    fileUrl: string,
    description?: string,
    message?: string
  ) => {
    const options: ShareOptions = Platform.select({
      ios: {
        failOnCancel: false,
        activityItemSources: [
          {
            // For sharing url with custom title.
            placeholderItem: {type: 'url', content: fileUrl},
            item: {default: {type: 'url', content: fileUrl}},
            subject: {default: title},
            linkMetadata: {title, icon: fileUrl, url: message},
          },
        ],
      },
      default: {title, message, url: fileUrl, failOnCancel: false},
    });

    RNShare.open(options);
  };

  GetDeliveryOptionLabelValue(countryCode, deliveryOption, mto = 'MoneyGram') {
    if (
      mto.toLowerCase() === 'moneygram' &&
      countryCode === 'PHL' &&
      deliveryOption === 'WILL_CALL'
    ) {
      return i18n.t('beneficiaries.PHL_Label_DeliveryOption');
    }
    return i18n.t(`beneficiaries.${deliveryOption}`);
  }

  HandleEmailChanging(value) {
    const emilReg = new RegExp('^[\\w\\d._-]+@[\\w\\d.-]+\\.[\\w]{2,6}$');
    return emilReg.test(value);
  }

  EncodeToBase64 = async (response) => {
    const fileType = response.type;
    const result: any = {};
    if (fileType) {
      result.extension = fileType.substr(fileType.indexOf('/') + 1);
      const realURI = Platform.select({
        android: response.uri,
        ios: decodeURI(response.uri),
      });
      if (realURI) {
        result.name = response.name.replace(/\s/g, '');
        result.path = Array.isArray(uuid.v4()) ? uuid.v4().join() : uuid.v4();
        result.size = response.size;
        result.type = fileType?.split('/')[1].toUpperCase();
        result.blob = await RNFS.readFile(realURI, 'base64');
        return result;
      } else {
        throw new Error('Failed to process file');
      }
    } else {
      throw new Error('Failed to process file');
    }
  };
  formatPhoneNumberWithDashes = (number: string): string => {
    // Remove any non-numeric characters from the input string
    number = number.replace(/\D/g, '');

    // Check if the number is a valid Saudi Arabia mobile number
    if (!/^9665\d{8}$/.test(number)) {
      // If not, return the original number
      return number;
    }

    // Add the country code and split the number into its parts
    const parts: any = number
      .replace(/^966/, '+966')
      .match(/^(\+\d{3})(\d{2})(\d{3})(\d{4})$/);

    // Format the number using the parts and return it
    return `${parts[1]} ${parts[2]}-${parts[3]}-${parts[4]}`;
  };

  SanitizeNumberInput = (input: string) => {
    const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
    const ENGLISH_DIGITS = '0123456789';

    let sanitizedValue = input.replace(
      /[٠١٢٣٤٥٦٧٨٩]/g,
      (char) => ENGLISH_DIGITS[ARABIC_DIGITS.indexOf(char)]
    );
    sanitizedValue = sanitizedValue.replace(/[^0-9.]/g, '');
    const matched = /(\d{1,5})[^.]*((?:\.\d{0,2})?)/.exec(sanitizedValue);
    if (!matched) {
      return '';
    }
    return matched[1] + (matched[2] || '');
  };

  IsUpgradeRequired = (latestVersion: string, currentVersion: string) => {
    const parts1 = latestVersion.split('.').map(Number);
    const parts2 = currentVersion.split('.').map(Number);

    for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
      const part1 = parts1[i] || 0;
      const part2 = parts2[i] || 0;

      if (part1 > part2) {
        return true;
      } else if (part1 < part2) {
        return false;
      }
    }
    // Versions are equal
    return false;
  };

  VerifyLocalIBAN = (iban: string): boolean => {
    // Arrays for converting letters to digits
    const letter = [
      'A',
      'B',
      'C',
      'D',
      'E',
      'F',
      'G',
      'H',
      'I',
      'J',
      'K',
      'L',
      'M',
      'N',
      'O',
      'P',
      'Q',
      'R',
      'S',
      'T',
      'U',
      'V',
      'W',
      'X',
      'Y',
      'Z',
    ];
    const digits = [
      '10',
      '11',
      '12',
      '13',
      '14',
      '15',
      '16',
      '17',
      '18',
      '19',
      '20',
      '21',
      '22',
      '23',
      '24',
      '25',
      '26',
      '27',
      '28',
      '29',
      '30',
      '31',
      '32',
      '33',
      '34',
      '35',
    ];

    // Saudi-specific IBAN parameters
    const sa_ilen = 24; // IBAN length
    const sa_ctry = 'SA'; // Country code
    const sa_bban = /\d{2}[A-Za-z0-9]{18}/;
    // IBAN must consist entirely of characters a-z, A-Z, 0-9
    let pattern = /\W|_/;
    if (pattern.test(iban)) {
      return false;
    }
    // First four characters must be letter-letter-digit-digit
    pattern = /^\D\D\d\d.+/;
    if (pattern.test(iban) === false) {
      return false;
    }
    // Check digits cannot be 00, 01 or 99
    pattern = /^\D\D00.+|^\D\D01.+|^\D\D99.+/;
    if (pattern.test(iban)) {
      return false;
    }
    // Validate country code
    const ctry = iban.substr(0, 2);
    if (ctry !== sa_ctry) {
      return false;
    }
    // Validate length
    if (iban.length - sa_ilen !== 0) {
      return false;
    }
    // Validate BBAN structure
    pattern = sa_bban;
    if (pattern.test(iban.substr(4, sa_ilen - 4)) === false) {
      return false;
    }
    // Convert to upper case
    iban = iban.toUpperCase();
    // Move country and check digits to the end
    iban = iban.substr(4, sa_ilen - 4) + iban.substr(0, 4);
    // Replace letters with digits
    for (let i = 0; i <= 25; i++) {
      while (iban.search(letter[i]) !== -1) {
        iban = iban.replace(letter[i], digits[i]);
      }
    }
    // Calculate modulo 97 remainder
    let coss = Math.ceil(iban.length / 7);
    let rmndr = '';
    for (let i = 1; i <= coss; i++) {
      rmndr = String(parseFloat(rmndr + iban.substr((i - 1) * 7, 7)) % 97);
    }
    // Remainder must be 1
    if (rmndr !== '1') {
      return false;
    }
    // IBAN is valid
    return true;
  };

  isLoggedIn = () => {
    return API.lastLoginDate !== null;
  };

  getCardColor = (cardNum) => {
    const {AppStylesV2} = useTheme();
    let type = this.GetCreditCardType(cardNum);
    switch (type) {
      case Util.Constants.CREDIT_CARD_TYPES.MADA:
        return AppStylesV2.solid_color_29;
      case Util.Constants.CREDIT_CARD_TYPES.VISA:
        return AppStylesV2.solid_color_31;
      case Util.Constants.CREDIT_CARD_TYPES.MASTER:
        return AppStylesV2.solid_color_32;
      default:
        return AppStylesV2.solid_color_30;
    }
  };
  isDataExpired = (dateVal, expirationTime = 6) => {
    const currentTime = new Date().getTime();
    var diff = Math.abs(currentTime - dateVal) / 3600000;
    return diff >= expirationTime;
  };

  removeSpacesfromString = (val) => {
    return val.replace(/\s/g, '');
  };

  getMonthDifference = (startDate, endDate) => {
    const startDateMoment = moment(startDate);
    const endDateMoment = moment(endDate);
    const diff = endDateMoment.diff(startDateMoment, 'months');
    return Math.floor(diff) + 1;
  };

  mapMTOMetadata = (mtos, mtosMetadata) => {
    if (!mtosMetadata || mtosMetadata?.length === 0) {
      return mtos.map((mto) => ({mto}));
    }
    const mtosWithMetadata = mtos.map((mto) => {
      if (mtosMetadata?.[mto]) {
        return {
          metadata: mtosMetadata[mto]?.filter(
            (metadata) => metadata.key !== 'SERVICE_DESC'
          ),
          mainMetadata: mtosMetadata[mto].filter((metadata) => metadata.isMain),
          mto: mto,
          serviceDetails: mtosMetadata[mto]?.filter(
            (metadata) => metadata.key === 'SERVICE_DESC'
          )[0],
        };
      } else {
        return {mto};
      }
    });

    return mtosWithMetadata;
  };

  getCompetitiveDetailIcon = (name, isMain, active) => {
    const iconsMap = {
      DELIVERY_TIME: 'delivery-time',
      RECEIVER_BANKS: 'bank-icon',
      EASY_TO_TRACK: 'traceability',
      AMENDMENT: 'amendment',
      CHARGES_FEES: 'charges-fees',
      CANCELLATION: 'cancellation',
      DELIVERY_TIME_Sub: 'delivery-time-blue',
      EASY_TO_TRACK_Sub: 'traceability-blue',
      CANCELLATION_Sub: 'cancellation-blue',
      RECEIVER_BANKS_Sub: 'bank-blue',
      AMENDMENT_Sub: 'amendment-blue',
      CHARGES_FEES_Sub: 'charges-fees-blue',
      DELIVERY_TIME_active: 'delivery-time-white',
      EASY_TO_TRACK_active: 'traceability-white',
      CANCELLATION_active: 'cancellation-white',
      RECEIVER_BANKS_active: 'bank-icon-white',
      AMENDMENT_active: 'amendment-white',
      CHARGES_FEES_active: 'charges-fees-white',
    };

    return iconsMap[`${name}${!isMain ? '_Sub' : active ? '_active' : ''}`];
  };

  getMTOName = (mto) => {
    return {
      H2H: 'IntTransfer.Manage.Label2',
      MoneyGram: 'IntTransfer.Manage.Label1',
      Transfast: 'IntTransfer.Manage.Label4',
      Ria: 'IntTransfer.Manage.Label3',
    }[mto];
  };

  mtoDetailTextMapping = (t, key, value, isTitle, valueToUse) => {
    if (key === 'DELIVERY_TIME' && isTitle) {
      return t('IntTransfer.TransferAmount.Label1');
    }

    return {
      DELIVERY_TIME: valueToUse,
      RECEIVER_BANKS: valueToUse,
      CANCELLATION: t('IntTransfer.TransferAmount.Label4'),
      AMENDMENT: t('IntTransfer.TransferAmount.Label5'),
      CHARGES_FEES: t('IntTransfer.TransferAmount.Label6'),
      EASY_TO_TRACK: t('EasyToTrack.Label'),
    }[key];
  };

  isKidAccount = () => {
    const tierCode = RootReducer.getState().UserTierDetails?.code;
    return ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode);
  };
  getRewardStatus = (status: string) => {
    if (status === Constants.TRANSFER_GAME_REDEMPTION_STATUS.PLAYED) {
      return i18n.t('Pending.Status');
    } else if (status === Constants.TRANSFER_GAME_REDEMPTION_STATUS.CANCELED) {
      return i18n.t('Cancelled.Status');
    } else if (status === Constants.TRANSFER_GAME_REDEMPTION_STATUS.REDEEMED) {
      return i18n.t('Received.Status');
    }
    return i18n.t('Pending.Status');
  };

  getRewardStatusColor = (status: string) => {
    // const {AppStylesV2} = useTheme();
    const AppStylesV2 = getAppStyle();

    if (status === Constants.TRANSFER_GAME_REDEMPTION_STATUS.PLAYED) {
      return AppStylesV2.primary;
    } else if (status === Constants.TRANSFER_GAME_REDEMPTION_STATUS.CANCELED) {
      return AppStylesV2.solid_color_10;
    } else if (status === Constants.TRANSFER_GAME_REDEMPTION_STATUS.REDEEMED) {
      return AppStylesV2.background_positive;
    }
    return AppStylesV2.primary;
  };

  getTransfastPayoutLocation = (countryCode: string) => {
    try {
      const COUNTRIES = JSON.parse(
        this.getRemoteValue(
          Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.TRANSFAST_PAYOUT_SERVICES
        )
      );
      const Country = COUNTRIES?.payoutLocations?.find(
        (country) => country.countryCode === countryCode
      );
      if (Country) {
        return languageUtil.translate({
          ar: Country?.payoutServices[0]?.serviceName?.ar,
          en: Country?.payoutServices[0]?.serviceName?.en,
        });
      }
    } catch (error) {
      console.error('getTransfastPayoutServices', error);
    }
    return null;
  };

  getPoiType = (poiNumber) => {
    const typeCode = Util.Functions.ValidateSaudiID(poiNumber, true);
    switch (Number(typeCode)) {
      case 1:
        return 'NAT';
      case 2:
        return 'IQA';
      case 3:
      case 4:
      case 5:
      case 6:
        return 'BOR';
      default:
        return '';
    }
  };

  ValidateAmount = (number, whole = 5, decimal = 2) => {
    return new RegExp(`^\\d{0,${whole}}(?:\\.\\d{0,${decimal}})?$`).test(
      number
    );
  };

  callCustomerCare = () => {
    const phoneNumber = Platform.select({
      android: `tel:80018000`,
      ios: `telprompt:80018000`,
    });
    Linking.canOpenURL(phoneNumber)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(phoneNumber);
        }
      })
      .catch(console.error);
  };

  callCustomerSupport = (dispatch, number = 80018000) => {
    const phoneNumber =
      Platform.OS === 'android' ? `tel:${number}` : `telprompt:${number}`;
    Linking.canOpenURL(phoneNumber)
      .then((supported) => {
        if (!supported) {
          dispatch?.(SetToast('Phone number is not available', 'warning'));
        } else {
          return Linking.openURL(phoneNumber);
        }
      })
      .catch((err) => console.error(err));
  };

  isRateLimitExceeded = (errorCode: string): boolean =>
    errorCode === API.CONSTANTS.ERRORS.RATE_LIMIT_EXCEEDED;

  getWUTransactionType = (deliveryOption) => {
    switch (deliveryOption) {
      case Util.Constants.MTO_DELIVERY_OPTIONS.BANK_DEPOSIT:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT;
      case Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER;
      case Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER;
    }
  };

  getDeliveryOptionLabel = (deliveryOption: string) => {
    return {
      WILL_CALL: 'IntTransfer.DelivOption.Label1',
      DIRECT_TO_ACCT: 'IntTransfer.DelivOption.Label3',
      BANK_DEPOSIT: 'IntTransfer.DelivOption.Label2',
    }[deliveryOption];
  };

  capitalizeFirstChar(type: string): string {
    return type
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' '); // Capitalize first Char of each word
  }

  isBulkUser = () => {
    const userDetails = AppContext.get(USER_PRE_LOGIN_DETAILS, true);
    return userDetails?.hasUser && userDetails?.forceResetPasscode;
  };

  AbbreviateNumber(number) {
    const lookup = [
      {value: 1e12, symbol: 'T'},
      {value: 1e9, symbol: 'B'},
      {value: 1e6, symbol: 'M'},
      {value: 1e3, symbol: 'k'},
      {value: 1, symbol: ''},
    ];

    const item = _.find(lookup, (i) => number >= i.value) || {
      value: 1,
      symbol: '',
    };

    return `${number / item.value}${item.symbol}`;
  }

  GetRemainingDuration(futureTime: string) {
    const now = moment();
    const end = moment(futureTime);

    if (!end.isValid() || end.isSameOrBefore(now)) {
      return '0m';
    }

    const duration = moment.duration(end.diff(now));

    const days = duration.days();
    const hours = duration.hours();
    const minutes = duration.minutes();
    const seconds = duration.seconds();

    const parts = [
      {label: 'd', value: days},
      {label: 'h', value: hours},
      {label: 'm', value: minutes},
      {label: 's', value: seconds},
    ];

    return (
      parts
        .filter((part) => part.value > 0)
        .map((part) => `${part.value}${part.label}`)
        .join(' ') || '0m'
    );
  }

  isVisitorIdExpired() {
    const userWallets: ReducerTypes['UserWallets'] =
      RootReducer.getState().UserWallets;
    const isIdExpired = RootReducer.getState().UserDetails?.isIdExpired;
    return (
      isIdExpired && userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR
    );
  }

  async callSupport(phone) {
    let phoneNumber = '';

    if (Platform.OS !== 'android') {
      phoneNumber = `telprompt:${phone}`;
    } else {
      phoneNumber = `tel:${phone}`;
    }

    try {
      const supported = await Linking.canOpenURL(phoneNumber);
      if (!supported) {
        RootReducer.dispatch(
          SetToast(
            API.getErrorMessage('Phone number is not available'),
            'danger'
          )
        );
        return false;
      } else {
        await Linking.openURL(phoneNumber);
        return true;
      }
    } catch (error) {
      console.error('error with the call:', error);
      return false;
    }
  }

  isKYCRequired(kycRequiredReason?: string): boolean {
    const requiresKYC = [
      Util.Constants.KYC_REQUIRED_REASON.KYC_EXPIRED,
      Util.Constants.KYC_REQUIRED_REASON.KYC_NEVER_FILLED,
      Util.Constants.KYC_REQUIRED_REASON.DORMANT,
      Util.Constants.KYC_REQUIRED_REASON.DORMANT_UNCLAIMED,
    ].some((item) => item === kycRequiredReason);
    return requiresKYC;
  }

  isEligibleForSPL(): boolean {
    const {poiNumber} = RootReducer.getState().UserDetails;

    // Check if user is not a kid account
    const isNotKidAccount = !this.isKidAccount();

    // Check if POI number starts with 1 or 2
    const hasValidPoiNumber = /^[12]/.test(poiNumber);

    // Check if national address editing is entitled
    const isNationalAddressEntitled = Util.Functions.IsItemEntitled(
      Util.Constants.ITEM_ENTITLEMENTS.NATIONAL_ADDRESS_ENABLED
    )?.entitled;

    return isNotKidAccount && hasValidPoiNumber && isNationalAddressEntitled;
  }

  isBranchIOEntitled(): boolean {
    return (
      this.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.BRANCH_IO)
        ?.entitled ?? false
    );
  }
}

export default Functions;
