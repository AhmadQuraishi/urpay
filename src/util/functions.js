// @flow

import {
  NativeModules,
  Dimensions,
  PixelRatio,
  Platform,
  I18nManager,
  Alert as ReactAlert,
  PermissionsAndroid,
  LayoutAnimation,
  Share as ReactShare,
  Animated,
  Linking,
} from 'react-native';
import moment from 'moment';
import Keychain from 'react-native-keychain';
import CryptoJS from 'react-native-crypto-js';
import {sha256} from 'react-native-sha256';
import {RSA} from 'react-native-rsa-native';
import {RootReducer} from '../../App';
import PushNotification from 'react-native-push-notification';
import API from '../api';
import Constants from './constants';
import i18n from '../i18next/i18n';
import {Util} from './index';
import AsyncStorage from '@react-native-community/async-storage';
import RNRestart from 'react-native-restart';
import Contacts from 'react-native-contacts';
import {AppStyles} from '../App.style';
import Icon from '../components/Icons';
import React from 'react';
import messaging from '@react-native-firebase/messaging';
import {PrivateRoutes} from '../routes/RoutesList';
import type {ReducerTypes} from '../redux/redux.reducers';
import {LOGIN_STATUS} from '../redux/redux.actions/setLoginStatus';
import _ from 'lodash';

class Functions {
  notificationHandler;
  navigation: any;

  constructor() {}

  setNavigation(nav) {
    this.navigation = nav;
  }

  FontSize(size: number) {
    const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get(
      'window',
    );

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

  HexToRgb(hex: string): string {
    // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
    var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, function (m, r, g, b) {
      return r + r + g + g + b + b;
    });

    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(
          result[3],
          16,
        )}`
      : null;
  }

  MoneyFormat(
    amount: number,
    decimalCount: number = 2,
    decimal: string = '.',
    thousands: string = ',',
  ): string {
    try {
      decimalCount = Math.abs(decimalCount);
      decimalCount = isNaN(decimalCount) ? 2 : decimalCount;

      const negativeSign = amount < 0 ? '-' : '';

      let i = parseInt(
        (amount = Math.abs(Number(amount) || 0).toFixed(decimalCount)),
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
      return false;
    }
  }

  GetIDType(ID: string): any {
    if (ID.substring(0, 1) === '2') {
      return Constants.POI_TYPES.IQAMA;
    } else {
      return Constants.POI_TYPES.NATION_ID;
    }
  }

  async BioAuthentication(options: any): any {
    try {
      const cred = await Keychain.getGenericPassword(options);
      return Promise.resolve(cred);
    } catch (e) {
      this.Logging(e, 'info');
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
    try {
      const result = await Keychain.getSupportedBiometryType();
      const supportedList = [
        Keychain.BIOMETRY_TYPE.FINGERPRINT,
        Keychain.BIOMETRY_TYPE.TOUCH_ID,
        Keychain.BIOMETRY_TYPE.FACE_ID,
      ];
      return supportedList.indexOf(result) > -1;
    } catch (e) {
      return false;
    }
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
      await Keychain.setGenericPassword(username, password, {
        accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
        accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
      });
      await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO, 'true');
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ResetBio() {
    await Keychain.resetGenericPassword();
    await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO, 'false');
    return Promise.resolve();
  }

  GeneratePaymentPayload(
    amt: number,
    trackId: string,
    responseURL?: string,
    errorURL?: string,
  ) {
    const payload = JSON.stringify([
      {
        amt: MoneyFormat(amt).toString(),
        action: '1',
        password: Util.Constants.PAYMENT_GW_PASS,
        id: Util.Constants.PAYMENT_GW_TRNS_ID,
        currencyCode: '682',
        trackId: trackId.toString(),
        udf1: 'udf1text',
        udf2: 'udf2text',
        udf3: 'udf3text',
        udf4: 'udf4text',
        udf5: 'udf5text',
        responseURL: 'http://34.254.168.73:17080/PGW/Success',
        errorURL: 'http://34.254.168.73:17080/PGW/Fail',
      },
    ]);
    const key = CryptoJS.enc.Utf8.parse(Util.Constants.PAYMENT_GW_KEY);
    const iv = CryptoJS.enc.Utf8.parse(Util.Constants.PAYMENT_GW_IV);
    let encrypted = CryptoJS.AES.encrypt(payload, key, {iv: iv});
    // console.log(encrypted);
    encrypted = CryptoJS.enc.Hex.stringify(encrypted.ciphertext);
    console.log(encrypted);
    return encrypted;
  }

  GenerateRandomKey(length: number = 16): {key: string, base64Key: string} {
    const randomChars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += randomChars.charAt(
        Math.floor(Math.random() * randomChars.length),
      );
    }

    const x = CryptoJS.enc.Utf8.parse(result);
    const base64Key = CryptoJS.enc.Base64.stringify(x);
    return {
      key: result,
      base64Key: base64Key,
    };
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

  HashPassword: * = (password): * => {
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

  DecryptCardInformation(encryptedInfo: string, key: string): string {
    const utf8Key = CryptoJS.enc.Utf8.parse(key);
    var decrypt = CryptoJS.AES.decrypt(encryptedInfo, utf8Key, {
      iv: CryptoJS.enc.Hex.parse('0000000000000000'),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    return decrypt.toString(CryptoJS.enc.Utf8);
  }

  AESEncryption(text: string, key: string): string {
    const base64key = CryptoJS.enc.Base64.parse(key);
    const encrypt = CryptoJS.AES.encrypt(text, base64key, {
      iv: CryptoJS.enc.Hex.parse('0000000000000000'),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    return encrypt.toString();
  }

  RSAEncryption(text: string, action: 'cardsEncryption'): * {
    return new Promise(async (resolve, reject) => {
      try {
        let encryption;
        switch (action) {
          case 'cardsEncryption':
            encryption = await RSA.encrypt(text, Constants.CARDS_PUBLIC_KEY);
            encryption = encryption.replace(/(\r\n|\n|\r)/gm, '');
            break;
          default:
            encryption = await RSA.encrypt(text, Constants.BE_DB_PUBLIC_KEY);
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
    length: number = 100,
  ): Array<{label: string, value: number}> {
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
    action: (id: any, isSuccess: boolean) => void,
  ) {
    const buttons = [];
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
   * -1 - invalid
   * @param id
   * @returns {number|string}
   * @constructor
   */
  ValidateSaudiID(id: string) {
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
    if (type !== '2' && type !== '1') {
      return -1;
    }
    var sum = 0;
    for (var i = 0; i < 10; i++) {
      if (i % 2 === 0) {
        var ZFOdd = String('00' + String(Number(id.substr(i, 1)) * 2)).slice(
          -2,
        );
        sum += Number(ZFOdd.substr(0, 1)) + Number(ZFOdd.substr(1, 1));
      } else {
        sum += Number(id.substr(i, 1));
      }
    }
    return sum % 10 !== 0 ? -1 : type;
  }

  ValidateMobile(number: ?number, country: 'SA' = 'SA') {
    const mobileReg = new RegExp('^[0-9]{10}$');
    return mobileReg.test(number);
  }

  DateTimeFormat(
    date,
    withTime: boolean = false,
    isRelative: boolean = false,
    lng: 'en' | 'ar' = 'en',
  ) {
    if (withTime === false) {
      return moment(date).format('MMM, DD YYYY');
    } else {
      return moment(date).format('MMM DD YYYY  hh:mm A');
    }
  }

  GetCreditCardType(cardNumber: string): string {
    const visaReg = new RegExp('^4[0-9]{6,}$');
    const masterReg = new RegExp(
      '^5[1-5][0-9]{5,}|222[1-9][0-9]{3,}|22[3-9][0-9]{4,}|2[3-6][0-9]{5,}|27[01][0-9]{4,}|2720[0-9]{3,}$',
    );

    const isVisa = visaReg.test(cardNumber);
    const isMaster = masterReg.test(cardNumber);
    console.log('here is the new card number', cardNumber);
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
    return Constants.CREDIT_CARD_TYPES.VISA;
  }

  CalculateFees(data: {
    category: string,
    txnAmt: number,
    percentage?: number,
    feeAmt: number,
    vatAmt: number,
  }): {total: number, fee: number} {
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
      0x0000,
      0x1021,
      0x2042,
      0x3063,
      0x4084,
      0x50a5,
      0x60c6,
      0x70e7,
      0x8108,
      0x9129,
      0xa14a,
      0xb16b,
      0xc18c,
      0xd1ad,
      0xe1ce,
      0xf1ef,
      0x1231,
      0x0210,
      0x3273,
      0x2252,
      0x52b5,
      0x4294,
      0x72f7,
      0x62d6,
      0x9339,
      0x8318,
      0xb37b,
      0xa35a,
      0xd3bd,
      0xc39c,
      0xf3ff,
      0xe3de,
      0x2462,
      0x3443,
      0x0420,
      0x1401,
      0x64e6,
      0x74c7,
      0x44a4,
      0x5485,
      0xa56a,
      0xb54b,
      0x8528,
      0x9509,
      0xe5ee,
      0xf5cf,
      0xc5ac,
      0xd58d,
      0x3653,
      0x2672,
      0x1611,
      0x0630,
      0x76d7,
      0x66f6,
      0x5695,
      0x46b4,
      0xb75b,
      0xa77a,
      0x9719,
      0x8738,
      0xf7df,
      0xe7fe,
      0xd79d,
      0xc7bc,
      0x48c4,
      0x58e5,
      0x6886,
      0x78a7,
      0x0840,
      0x1861,
      0x2802,
      0x3823,
      0xc9cc,
      0xd9ed,
      0xe98e,
      0xf9af,
      0x8948,
      0x9969,
      0xa90a,
      0xb92b,
      0x5af5,
      0x4ad4,
      0x7ab7,
      0x6a96,
      0x1a71,
      0x0a50,
      0x3a33,
      0x2a12,
      0xdbfd,
      0xcbdc,
      0xfbbf,
      0xeb9e,
      0x9b79,
      0x8b58,
      0xbb3b,
      0xab1a,
      0x6ca6,
      0x7c87,
      0x4ce4,
      0x5cc5,
      0x2c22,
      0x3c03,
      0x0c60,
      0x1c41,
      0xedae,
      0xfd8f,
      0xcdec,
      0xddcd,
      0xad2a,
      0xbd0b,
      0x8d68,
      0x9d49,
      0x7e97,
      0x6eb6,
      0x5ed5,
      0x4ef4,
      0x3e13,
      0x2e32,
      0x1e51,
      0x0e70,
      0xff9f,
      0xefbe,
      0xdfdd,
      0xcffc,
      0xbf1b,
      0xaf3a,
      0x9f59,
      0x8f78,
      0x9188,
      0x81a9,
      0xb1ca,
      0xa1eb,
      0xd10c,
      0xc12d,
      0xf14e,
      0xe16f,
      0x1080,
      0x00a1,
      0x30c2,
      0x20e3,
      0x5004,
      0x4025,
      0x7046,
      0x6067,
      0x83b9,
      0x9398,
      0xa3fb,
      0xb3da,
      0xc33d,
      0xd31c,
      0xe37f,
      0xf35e,
      0x02b1,
      0x1290,
      0x22f3,
      0x32d2,
      0x4235,
      0x5214,
      0x6277,
      0x7256,
      0xb5ea,
      0xa5cb,
      0x95a8,
      0x8589,
      0xf56e,
      0xe54f,
      0xd52c,
      0xc50d,
      0x34e2,
      0x24c3,
      0x14a0,
      0x0481,
      0x7466,
      0x6447,
      0x5424,
      0x4405,
      0xa7db,
      0xb7fa,
      0x8799,
      0x97b8,
      0xe75f,
      0xf77e,
      0xc71d,
      0xd73c,
      0x26d3,
      0x36f2,
      0x0691,
      0x16b0,
      0x6657,
      0x7676,
      0x4615,
      0x5634,
      0xd94c,
      0xc96d,
      0xf90e,
      0xe92f,
      0x99c8,
      0x89e9,
      0xb98a,
      0xa9ab,
      0x5844,
      0x4865,
      0x7806,
      0x6827,
      0x18c0,
      0x08e1,
      0x3882,
      0x28a3,
      0xcb7d,
      0xdb5c,
      0xeb3f,
      0xfb1e,
      0x8bf9,
      0x9bd8,
      0xabbb,
      0xbb9a,
      0x4a75,
      0x5a54,
      0x6a37,
      0x7a16,
      0x0af1,
      0x1ad0,
      0x2ab3,
      0x3a92,
      0xfd2e,
      0xed0f,
      0xdd6c,
      0xcd4d,
      0xbdaa,
      0xad8b,
      0x9de8,
      0x8dc9,
      0x7c26,
      0x6c07,
      0x5c64,
      0x4c45,
      0x3ca2,
      0x2c83,
      0x1ce0,
      0x0cc1,
      0xef1f,
      0xff3e,
      0xcf5d,
      0xdf7c,
      0xaf9b,
      0xbfba,
      0x8fd9,
      0x9ff8,
      0x6e17,
      0x7e36,
      0x4e55,
      0x5e74,
      0x2e93,
      0x3eb2,
      0x0ed1,
      0x1ef0,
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
    let saqrDataObj = {};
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
      const tempLangLength = `${saqrDataObj.lang}${saqrDataObj.ArName}${saqrDataObj.ArCity}`
        .length;
      tampleteLanguage = `64${tempLangLength}${saqrDataObj.lang}${saqrDataObj.ArName}${saqrDataObj.ArCity}`;
    }

    if (QR.tranVATamount !== undefined) {
      let AdditionalAmountslength = `${saqrDataObj.GlobalUniqueID}${saqrDataObj.tranVATamount}`
        .length;
      AdditionalAmounts = `54${AdditionalAmountslength}${saqrDataObj.GlobalUniqueID}${saqrDataObj.tranVATamount}`;
      let additionalDataLength = `${saqrDataObj.billNo}${saqrDataObj.mobileNo}${saqrDataObj.storeLabel}${saqrDataObj.loyeltyNo}${saqrDataObj.RefLabel}${saqrDataObj.CustomerLabel}${saqrDataObj.TerminalLabel}${saqrDataObj.purposeOfTrans}${saqrDataObj.AdditionalConsumerDataReq}${saqrDataObj.MerchantTaxID}${saqrDataObj.MerchantChannel}${AdditionalAmounts}`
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
    let obj = {};
    let isValid = true;
    while (string !== '') {
      let Length = string.substring(2, 4);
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
          'add',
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
    id: string,
    totalLabel: string,
    totalAmt: string,
    itemsList: {label: string, value: string}[],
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

  GetLanguageDirection(lang: string) {
    switch (lang) {
      case Constants.LANGUAGES.AR || Constants.LANGUAGES.UR:
        return 'rtl';
      default:
        return 'ltr';
    }
  }

  async ChangeLanguage(lang, withAlert = true) {
    try {
      const direction = this.GetLanguageDirection(lang);

      if (withAlert) {
        this.Alert(
          i18n.t('general.changeLanguage'),
          i18n.t('general.messages.8'),
          '33',
          i18n.t('general.yes'),
          i18n.t('general.cancel'),
          async (id, isSuccess) => {
            if (isSuccess) {
              await AsyncStorage.setItem(
                Util.Constants.ASYNC_STORAGE_KEYS.LANG,
                lang,
              );
              await this.ChangeDirection(direction);
            }
          },
        );
      } else {
        await this.ChangeDirection(direction);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async ChangeDirection(direction) {
    if (direction === 'rtl') {
      await I18nManager.forceRTL(true);
      await I18nManager.allowRTL(true);
    } else {
      await I18nManager.forceRTL(false);
      await I18nManager.allowRTL(false);
    }
    RNRestart.Restart();
  }

  FormatDateRelativeToToday(date: string): string {
    const momentDate = moment(date);
    return moment(momentDate).calendar(null, {
      lastDay: '[Yesterday]',
      sameDay: '[Today]',
      nextDay: '[Tomorrow]',
      lastWeek: '[last] dddd',
      nextWeek: 'dddd',
      sameElse: 'DD-MM-YYYY',
    });
  }

  SortSectionListOnTitle(
    currentList: {title: string, data: Object[]}[],
    newList: {title: string, data: Object[]}[],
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

  GetTxnType(type: string): string {
    switch (type) {
      case Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
        return 'Wallet To Wallet';
      case Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
        return 'WALLET TO MOBILE';
      case Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER:
        return 'Mastercard';
      case Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA:
        return 'VISA';
      case Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA:
        return 'MADA';
      case Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY:
        return 'Apple Pay';
      case Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR:
        return i18n.t('general.transactionRequestType.PAY_DYNAMIC_QR');
      case Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY:
        return i18n.t('general.transactionRequestType.CIN_LOYALTY');
      case Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR:
        return i18n.t('general.transactionRequestType.PAY_STATIC_QR');
      case Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
        return i18n.t('general.transactionRequestType.SEND_MONEY');
      case Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST:
        return i18n.t('general.transactionRequestType.CONSUMER_MONEY_REQUEST');
      case Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST:
        return i18n.t(
          'general.transactionRequestType.MERCHANT_PAYMENT_REQUEST',
        );
      case Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR:
        return i18n.t('general.transactionRequestType.PAY_MERCHANT_QR');
      case Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE:
        return i18n.t('general.transactionRequestType.CIN_SARIE');
      case Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
        return i18n.t('general.transactionRequestType.PAY_MONEY_GRAM');
      case Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_REFUND:
        return i18n.t('general.transactionRequestType.MERCHANT_REFUND');
      case Constants.TRANSACTION_REQUEST_TYPES.DEFAULT_CARD_ISSUANCE:
        return i18n.t('general.transactionRequestType.DEFAULT_CARD_ISSUANCE');
      case Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_CARD_ISSUANCE:
        return i18n.t('general.transactionRequestType.PLATINUM_CARD_ISSUANCE');
      case Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
        return i18n.t('general.transactionRequestType.CLASSIC_CARD_ISSUANCE');
      case Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYOUT:
        return i18n.t('general.transactionRequestType.MERCHANT_PAYOUT');
      default:
        return '---';
    }
  }

  /**
   * Get first 2 Char from a string.
   * used in name to show first 2 char from the full name
   * @param string
   * @returns {string}
   * @constructor
   */
  GetCharsFromString(string: string) {
    const name = string.trim().split(' ');
    if (name.length > 1) {
      return `${name[0][0].toUpperCase()}${name[
        name.length - 1
      ][0].toUpperCase()}`;
    } else if (name.length === 1) {
      return `${name[0][0].toUpperCase()}`;
    } else {
      return '---';
    }
  }

  GetTransactionListData(txnData: any) {
    /*
                                                                //first one is the default for non know types
                                                                ----Pay Wallet / PAY_MOBILE /SEND_MONEY
                                                                    counterpartPartyNameAr - title
                                                                    transactionRequestType - sub-title
                                                                    LOGO - Text / IMG when available
                                                                    transactionType: 'credit" amount in black 'debit' in red with minus
                                                                    transactionDateAndTime: for date and time
                                                                ----PAY_STATIC_QR / PAY_DYNAMIC_QR
                                                                    counterpartPartyNameAr - title
                                                                    transactionRequestType - sub-title
                                                                    LOGO - Text / IMG when available
                                                                    transactionType: 'credit" amount in black 'debit' in red with minus
                                                                    transactionDateAndTime: for date and time
                                                                ----CIN_CARD_VISA / CIN_CARD_MASTER / CIN_CARD_MADA /CIN_APPLEPAY
                                                                    transactionRequestType - Title (from our translation  + cardSuffix)
                                                                    "Add Money" - Static value
                                                                    LOGO - Visa/master/mada/apple LOGO -- from our side
                                                                    transactionType: 'credit" amount in black 'debit' in red with minus
                                                                    transactionDateAndTime: for date and time
                                                                ----COUT_SARIE
                                                                    counterpartPartyNameAr - title
                                                                    transactionRequestType - sub-title
                                                                    LOGO - TEXT
                                                                    transactionType: 'credit" amount in black 'debit' in red with minus
                                                                    transactionDateAndTime: for date and time
                                                                ----COUT_BANK_ACCOUNT:
                                                                    counterpartIBAN - title
                                                                    transactionRequestType - sub-title
                                                                    LOGO - STATIC Icon
                                                                    transactionType: 'credit" amount in black 'debit' in red with minus
                                                                    transactionDateAndTime: for date and time
                                                                 */
    let showData: {
      id: string,
      title: string,
      subTitle: string,
      logoType: 'text' | 'icon' | 'img',
      icon: {icon: string, bg: string, color: string},
      amount: string,
      currency: string,
      type: string,
      dateTime: string,
    };
    let title;
    switch (txnData.transactionRequestType) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST:
        title =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: this.GetTxnType(txnData.transactionRequestType),
          amount: this.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          icon: {
            icon: txnData.logo
              ? Util.Functions.GetProfileImageURI(txnData.logo)
              : null,
            bg: this.GetNameBgColor(title),
            color: AppStyles.base_color_10,
          },
          logoType: txnData.logo ? 'img' : 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_REFUND:
        title =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: this.GetTxnType(txnData.transactionRequestType),
          amount: this.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          icon: {
            icon: txnData.logo
              ? Util.Functions.GetProfileImageURI(txnData.logo)
              : null,
            bg: this.GetNameBgColor(title),
            color: AppStyles.base_color_10,
          },
          logoType: txnData.logo ? 'img' : 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR:
        title =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: this.GetTxnType(txnData.transactionRequestType),
          amount: this.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          icon: {
            icon: txnData.logo
              ? Util.Functions.GetProfileImageURI(txnData.logo)
              : null,
            bg: this.GetNameBgColor(title),
            color: AppStyles.base_color_10,
          },
          logoType: txnData.logo ? 'img' : 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY:
        let icon: {icon: string, color: string, bg: string};
        if (
          txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA
        ) {
          icon = {
            icon: 'Visa',
            bg: AppStyles.base_color_10,
            color: AppStyles.primary_color_2,
          };
        } else if (
          txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER
        ) {
          icon = {
            icon: 'Mastercard',
            bg: AppStyles.base_color_10,
            color: AppStyles.primary_color_2,
          };
        } else if (
          txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA
        ) {
          icon = {
            icon: 'Visa',
            bg: AppStyles.base_color_10,
            color: AppStyles.primary_color_2,
          };
        } else if (
          txnData.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY
        ) {
          icon = {
            icon: 'ApplePay',
            bg: AppStyles.base_color_10,
            color: 'black',
          };
        } else {
          icon = {
            icon: 'Visa',
            bg: AppStyles.base_color_1,
            color: AppStyles.primary_color_2,
          };
        }
        showData = {
          id: txnData.transactionReferenceId,
          title: `${this.GetTxnType(txnData.transactionRequestType)} (*${
            txnData.cardSuffix
          })`,
          subTitle: 'Add Money - Credit Card',
          amount: Util.Functions.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          logoType: 'icon',
          icon: icon,
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY:
        icon = {
          icon: 'Loyalty',
          bg: AppStyles.base_color_10,
          color: AppStyles.primary_color_2,
        };
        showData = {
          id: txnData.transactionReferenceId,
          title: `${this.GetTxnType(txnData.transactionRequestType)}`,
          subTitle: 'Add Money - Credit Card',
          amount: Util.Functions.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          logoType: 'icon',
          icon: icon,
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
        //avatal money gram icon
        //first name last name -- tile
        // sub title - delivery method.
        //amount - send currency
        title =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        showData = {
          id: txnData.transactionReferenceId,
          title: title,
          subTitle: this.GetTxnType(txnData.transactionRequestType),
          amount: this.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          icon: {
            bg: this.GetNameBgColor(title),
            color: AppStyles.base_color_10,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.DEFAULT_CARD_ISSUANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_CARD_ISSUANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
        icon = {
          icon: 'Visa',
          bg: AppStyles.base_color_10,
          color: AppStyles.primary_color_2,
        };
        showData = {
          id: txnData.transactionReferenceId,
          title: `${this.GetTxnType(txnData.transactionRequestType)} (*${
            txnData.cardSuffix
          })`,
          subTitle: 'Issue Card',
          amount: Util.Functions.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          logoType: 'icon',
          icon: icon,
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
        break;

      default:
        title =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        showData = {
          id: txnData.transactionReferenceId,
          title:
            i18n.language === 'en'
              ? txnData.counterpartPartyNameEn
              : txnData.counterpartPartyNameAr,
          subTitle: Util.Functions.GetTxnType(txnData.transactionRequestType),
          amount: Util.Functions.MoneyFormat(txnData.amount.value),
          currency: txnData.amount.currency,
          icon: {
            bg: this.GetNameBgColor(title),
            color: AppStyles.base_color_10,
          },
          logoType: 'text',
          type: txnData.transactionType,
          dateTime: txnData.timeFormat,
        };
    }
    return showData;
  }

  getAllowedCountries(val) {
    if (val.AllAllowed === true) {
      let i;
      let array = [];
      for (i = 0; i < Util.Constants.COUNTRIES.length; i++) {
        array.push(Util.Constants.COUNTRIES[i].code);
      }
      return array;
    } else {
      return val.AllowedList;
    }
  }

  GetTransactionDetailsData(txnData: any): * {
    let finalData: {
      id: string,
      topContainer: {
        key1: string,
        value1: string,
        key2: string,
        value2: string,
      }[],
      bottomContainer: {
        key1: string,
        value1: string,
        key2: string,
        value2: string,
      }[],
      actionsList: string[],
    };

    let dateTimeFormat,
      txnReqType,
      txnType,
      receiverSenderLabel,
      receiverSenderValue,
      receiverSenderBottomContainerLabel,
      isExpense;
    switch (txnData.transactionRequestType) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_REVERSAL:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderValue =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.senderMobile')
            : i18n.t('transactions.receiverMobile');
        isExpense =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT;
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: txnReqType,
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: receiverSenderLabel,
              value1: receiverSenderValue,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: `${isExpense ? '-' : ''}${this.MoneyFormat(
                txnData.amount.value,
              )}`,
            },
          ],
          bottomContainer: [
            {
              key1: receiverSenderBottomContainerLabel,
              value1: txnData.counterpartMobileNumber,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
        };
        break;

      case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderValue =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.senderMobile')
            : i18n.t('transactions.receiverMobile');
        isExpense =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT;
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: txnReqType,
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: receiverSenderLabel,
              value1: receiverSenderValue,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: `${isExpense ? '-' : ''}${this.MoneyFormat(
                txnData.amount.value,
              )}`,
            },
          ],
          bottomContainer: [
            {
              key1: receiverSenderBottomContainerLabel,
              value1: txnData.counterpartMobileNumber,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [
            Constants.ACTIONS_LIST.SHARE,
            Constants.ACTIONS_LIST.SPLIT,
          ],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderValue =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        isExpense =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT;
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: txnReqType,
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: receiverSenderLabel,
              value1: receiverSenderValue,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: `${isExpense ? '-' : ''}${this.MoneyFormat(
                txnData.amount.value,
              )}`,
            },
          ],
          bottomContainer: [
            {
              key1: receiverSenderBottomContainerLabel,
              value1: txnData.counterpartMobileNumber,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [
            Constants.ACTIONS_LIST.SHARE,
            Constants.ACTIONS_LIST.SPLIT,
          ],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: i18n.t('transactions.addMoney'),
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: 'Method',
              value1: txnReqType,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: this.MoneyFormat(txnData.amount.value),
            },
          ],
          bottomContainer: [
            {
              key1: i18n.t('transactions.cardEndingWith'),
              value1: `*${txnData.cardSuffix}`,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: i18n.t('transactions.addMoney'),
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: 'Method',
              value1: txnReqType,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: this.MoneyFormat(txnData.amount.value),
            },
          ],
          bottomContainer: [
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
        dateTimeFormat = moment(
          txnData.moneygramTransactionInfo.transactionDateAndTime,
        ).format(`${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`);
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.walletTransactionInfo.transactionRequestType}`,
        );
        const allowedToCancel =
          ['PRCSS', 'AVAIL', 'AFR'].indexOf(
            txnData.moneygramTransactionInfo.transactionStatus,
          ) > -1;
        const allowedToAmend =
          ['PRCSS', 'AVAIL', 'AFR'].indexOf(
            txnData.moneygramTransactionInfo.transactionStatus,
          ) > -1 &&
          ['WILL_CALL'].indexOf(
            txnData.moneygramTransactionInfo.deliveryOption,
          ) > -1;
        finalData = {
          id: txnData.walletTransactionInfo.transactionReferenceNumber,
          topContainer: [
            {
              key1: 'Type',
              value1: txnReqType,
              key2: 'Status',
              value2: txnData.moneygramTransactionInfo.transactionStatus,
            },
            {
              key1: 'Reference Number',
              value1: txnData.walletTransactionInfo.transactionReferenceNumber,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: 'Beneficiary',
              value1: `${txnData.moneygramTransactionInfo.receiverFirstName} ${txnData.moneygramTransactionInfo.receiverLastName}`,
              key2: `Amount in ${txnData.moneygramTransactionInfo.sendAmountInfo.sendAmount.currency}`,
              value2: this.MoneyFormat(
                txnData.moneygramTransactionInfo.sendAmountInfo.sendAmount
                  .value,
              ),
            },
          ],
          bottomContainer: [
            {
              key1: 'Moneygram Reference',
              value1: txnData.moneygramTransactionInfo.referenceNumber,
              key2: ' ',
              value2: ' ',
            },
            {
              key1: 'Delivery Option',
              value1: i18n.t(
                `beneficiaries.${txnData.moneygramTransactionInfo.deliveryOption}`,
              ),
              key2: 'Receive Country',
              value2: txnData.moneygramTransactionInfo.receiverCountry,
            },
            ...(txnData.walletTransactionInfo.receiverIBAN
              ? [
                  {
                    key1: 'Agent Name',
                    value1: txnData.moneygramTransactionInfo.receiveAgentName,
                    key2: 'Account Number',
                    value2: txnData.walletTransactionInfo.receiverIBAN,
                  },
                ]
              : []),
            {
              key1: `Receive Amount (${txnData.moneygramTransactionInfo.receiveAmountInfo.receiveAmount.currency})`,
              value1:
                txnData.moneygramTransactionInfo.receiveAmountInfo.receiveAmount
                  .value,
              key2: 'Exchange Rate',
              value2: `1 SAR = ${txnData.moneygramTransactionInfo.exchangeRateApplied}`,
            },
            {
              key1: 'Transfer Fees (SAR)',
              value1:
                txnData.moneygramTransactionInfo.sendAmountInfo.totalSendFees,
              key2: 'VAT (SAR)',
              value2:
                txnData.moneygramTransactionInfo.sendAmountInfo.totalSendTaxes,
            },
            ...(txnData.moneygramTransactionInfo.sendAmountInfo
              .totalDiscountAmount > 0
              ? [
                  {
                    key1: 'Discount Applied (SAR)',
                    value1:
                      txnData.moneygramTransactionInfo.sendAmountInfo
                        .totalDiscountAmount,
                    key2: ' ',
                    value2: ' ',
                  },
                ]
              : []),
            {
              key1: `Receiver Fees (${txnData.moneygramTransactionInfo.receiveAmountInfo.payoutCurrency})`,
              value1:
                txnData.moneygramTransactionInfo.receiveAmountInfo
                  .totalReceiveFees,
              key2: `Receiver Taxes (${txnData.moneygramTransactionInfo.receiveAmountInfo.payoutCurrency})`,
              value2:
                txnData.moneygramTransactionInfo.receiveAmountInfo
                  .totalReceiveTaxes,
            },
          ],
          actionsList: [
            Constants.ACTIONS_LIST.SHARE,
            ...(allowedToCancel === true
              ? [Constants.ACTIONS_LIST.MONEYGRAM_CANCEL]
              : []),
            ...(allowedToAmend === true
              ? [Constants.ACTIONS_LIST.MONEYGRAM_AMEND]
              : []),
          ],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderValue =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        isExpense =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT;
        finalData = {
          id: txnData.externalTransactionId,
          topContainer: [
            {
              key1: 'Type',
              value1: txnReqType,
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: receiverSenderLabel,
              value1: receiverSenderValue,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: `${isExpense ? '-' : ''}${this.MoneyFormat(
                txnData.amount.value,
              )}`,
            },
          ],
          bottomContainer: [
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_REFUND:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderValue =
          i18n.language === 'en'
            ? txnData.counterpartPartyNameEn
            : txnData.counterpartPartyNameAr;
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.senderMobile')
            : i18n.t('transactions.receiverMobile');
        isExpense =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT;
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: txnReqType,
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: receiverSenderLabel,
              value1: receiverSenderValue,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: `${isExpense ? '-' : ''}${this.MoneyFormat(
                txnData.amount.value,
              )}`,
            },
          ],
          bottomContainer: [
            {
              key1: receiverSenderBottomContainerLabel,
              value1: txnData.counterpartMobileNumber,
              key2: 'Original Transaction Reference Number',
              value2: txnData.parentTransactionReferenceNumber,
            },
            {
              key1: 'Fees',
              value1: 'FREE',
              key2: 'Vat',
              value2: 'FREE',
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.DEFAULT_CARD_ISSUANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_CARD_ISSUANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: i18n.t('transactions.issueCard'),
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: 'Card type',
              value1: txnReqType,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: this.MoneyFormat(txnData.amount.value),
            },
          ],
          bottomContainer: [
            {
              key1: i18n.t('transactions.cardEndingWith'),
              value1: `*${txnData.cardSuffix}`,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_LOAD:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_LOADING:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CARD_UNLOAD:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        finalData = {
          id: txnData.transactionReferenceId,
          topContainer: [
            {
              key1: 'Type',
              value1: i18n.t('transactions.issueCard'),
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: 'Card type',
              value1: txnReqType,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: this.MoneyFormat(txnData.amount.value),
            },
          ],
          bottomContainer: [
            {
              key1: i18n.t('transactions.cardEndingWith'),
              value1: `*${txnData.cardSuffix}`,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
        };
        break;
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM_CLEARANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS_CLEARANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_CLEARANCE:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        // case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYOUT:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        finalData = {
          id: txnData.transactionReferenceId,
          vpan: txnData.vpan,
          topContainer: [
            {
              key1: 'Type',
              value1: i18n.t('transactions.issueCard'),
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: 'Card type',
              value1: txnReqType,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: this.MoneyFormat(txnData.amount.value),
            },
          ],
          bottomContainer: [
            {
              key1: i18n.t('transactions.cardEndingWith'),
              value1: `*${txnData.cardSuffix}`,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          // actionsList: [
          //   Constants.ACTIONS_LIST.SHARE,
          // ],
          actionsList: [
            Constants.ACTIONS_LIST.SHARE,
            Constants.ACTIONS_LIST.DISPUTE,
          ],
        };
        break;

      default:
        dateTimeFormat = txnData.transactionDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`,
        );
        txnReqType = i18n.t(
          `general.transactionRequestType.${txnData.transactionRequestType}`,
        );
        txnType = i18n.t(`transactions.${txnData.transactionType}`);
        receiverSenderLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.CREDIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        receiverSenderBottomContainerLabel =
          txnData.transactionType === Constants.TRANSACTION_TYPES.DEBIT
            ? i18n.t('transactions.sender')
            : i18n.t('transactions.receiver');
        finalData = {
          id: txnData.transactionReferenceId,
          vpan: txnData.vpan,
          topContainer: [
            {
              key1: 'Type',
              value1: i18n.t('transactions.transaction'),
              key2: 'Category',
              value2: txnType,
            },
            {
              key1: 'Reference Number',
              value1: txnData.transactionReferenceId,
              key2: 'Date',
              value2: dateTimeFormat,
            },
            {
              key1: 'Card type',
              value1: txnReqType,
              key2: `Amount in ${txnData.amount.currency}`,
              value2: this.MoneyFormat(txnData.amount.value),
            },
          ],
          bottomContainer: [
            {
              key1: i18n.t('transactions.cardEndingWith'),
              value1: `*${txnData.cardSuffix}`,
              key2: '',
              value2: ' ',
            },
            {
              key1: `Fees in ${txnData.feeAmount.currency}`,
              value1: this.MoneyFormat(txnData.feeAmount.value),
              key2: `Vat in ${txnData.feeAmount.currency}`,
              value2: this.MoneyFormat(txnData.vatAmount.value),
            },
          ],
          actionsList: [Constants.ACTIONS_LIST.SHARE],
          // actionsList: [Constants.ACTIONS_LIST.SHARE,Constants.ACTIONS_LIST.DISPUTE],
        };
    }
    finalData.transactionType = txnData?.transactionRequestType;
    return finalData;
  }

  CheckContactsPermission(askForPermission: boolean = true): Promise<boolean> {
    return new Promise(async (resolve) => {
      //if the user passed false for askForPermission, then we just return the current status.
      if (askForPermission === false) {
        const isAuthorized = await Contacts.checkPermission();
        if (isAuthorized === 'authorized') {
          resolve(true);
        } else {
          resolve(false);
        }
        return;
      }
      if (Platform.OS === 'ios') {
        const permissionResult = await Contacts.checkPermission();
        if (permissionResult === 'undefined') {
          //request permission and reload the function
          const result = await Contacts.requestPermission();

          if (result === 'authorized') {
            resolve(true);
          } else {
            resolve(false);
          }
        } else if (permissionResult === 'authorized') {
          resolve(true);
        } else {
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
            },
          );
          resolve(false);
        }
      } else {
        try {
          const permissionResult: boolean = await PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
          );
          if (permissionResult === false) {
            //todo show the specific message and title
            const requestPermissionResult = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
            );
            if (
              requestPermissionResult === PermissionsAndroid.RESULTS.GRANTED
            ) {
              resolve(true);
            } else {
              resolve(false);
            }
          } else {
            resolve(true);
          }
        } catch (e) {
          Util.Functions.Logging(e);
          resolve(false);
        }
      }
    });
  }

  Share(message: string) {
    ReactShare.share({
      message: message,
    });
  }

  RenderCardTypeIcon = (
    cardNum: string,
    size: number = 40,
    fill?: string = '#fff',
    cardType?: string,
  ) => {
    let type: string;
    if (cardType) {
      type = cardType;
    } else {
      type = this.GetCreditCardType(cardNum);
    }

    switch (type) {
      case Util.Constants.CREDIT_CARD_TYPES.MADA:
        return <Icon name={'MADA'} width={size} height={size} fill={fill} />;
      case Util.Constants.CREDIT_CARD_TYPES.VISA:
        return <Icon name={'Visa'} width={size} height={size} fill={fill} />;
      case Util.Constants.CREDIT_CARD_TYPES.MASTER:
        return (
          <Icon name={'Mastercard'} width={size} height={size} fill={fill} />
        );
    }
    return null;
  };

  IsIOS() {
    return Platform.OS === 'ios';
  }

  ShakeAnimation = (animationVar) => {
    animationVar.setValue(0);
    Animated.loop(
      Animated.timing(animationVar, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      {iterations: 2},
    ).start();
  };

  GetProfileImageURI = (imgName, size: 'small' | 'medium' = 'small') => {
    return `${
      API.CONSTANTS.API_URLS.STRAPI_API
    }/uploads/${size}_${imgName}?${new Date()}`;
  };

  GetNameBgColor = (str) => {
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }

    var h = hash % 360;
    return 'hsl(' + h + ', ' + 50 + '%, ' + 40 + '%)';
  };

  ValidIBAN = (ibanValue: string) => {
    const iban = require('./ibanValidation');
    return iban.isValid(ibanValue);
  };

  /**
   * second paramter will return if first time or not
   * @param askForPermission
   * @returns {Promise<unknown>}
   * @constructor
   */
  async CheckNotificationPermission(
    askForPermission: boolean = false,
  ): Promise<{enabled: boolean, isFirstTime: boolean}> {
    return new Promise(async (resolve) => {
      PushNotification.checkPermissions(async (permList) => {
        const isFirstTime = permList.authorizationStatus === 0;
        if (askForPermission === true) {
          const authStatus = await messaging().requestPermission();
          const enabled =
            authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
            authStatus === messaging.AuthorizationStatus.PROVISIONAL;

          if (enabled) {
            resolve({enabled: true, isFirstTime: isFirstTime});
          } else {
            resolve({enabled: false, isFirstTime: isFirstTime});
          }
        } else {
          PushNotification.checkPermissions((permList) => {
            if (permList && permList.alert === true) {
              const isFirstTime = permList.authorizationStatus === 0;
              resolve({enabled: true, isFirstTime: isFirstTime});
            } else {
              resolve({enabled: false, isFirstTime: isFirstTime});
            }
          });
        }
      });
    });
  }

  async ReadNotificationMessages() {
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log('NOTIFICATION: ', JSON.stringify(remoteMessage));
      if (remoteMessage.notification) {
        Util.SharedProcess.GetNotificationsCounter();
      }
      try {
        PushNotification.localNotification({
          id: '33',
          title: 'Notification',
          message: remoteMessage.notification.body,
          userInfo: remoteMessage.data,
        });
      } catch (e) {
        console.log(e);
      }
      // Util.Functions.Alert('Notification', JSON.stringify(remoteMessage), '3', 'Done', 'Failed', (x, isSuccess) => {
      //     return true;
      // });
    });

    this.notificationHandler = unsubscribe;
    return unsubscribe;
  }

  figmaWidth(width, totalWidth = 375) {
    const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get(
      'window',
    );

    return (width / totalWidth) * SCREEN_WIDTH;
  }

  figmaHeight(height, totalHeight = 812) {
    const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get(
      'window',
    );

    return (height / totalHeight) * SCREEN_HEIGHT;
  }

  /**
   * used to navigate to specific page when user click on the push notification
   * @param pushPayload
   * @constructor
   */
  PushNotificationNavigation = (pushPayload) => {
    const reduxState: ReducerTypes = RootReducer.getState();
    if (
      !pushPayload &&
      reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN
    ) {
      return;
    }
    switch (pushPayload.action) {
      case 'RequestDetails':
        this.navigation.navigate(PrivateRoutes.REQUEST_MONEY.DETAILS, {
          id: pushPayload.id,
        });
        break;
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
    switch (action) {
      case 'RequestDetails':
        return payload.RequestId;
      default:
        return null;
    }
  }

  LayoutAnimation(
    animationType: 'easeInEaseOut' | 'spring',
    noScrollView = false,
  ) {
    try {
      switch (animationType) {
        case 'easeInEaseOut':
          LayoutAnimation.configureNext({
            duration: 300,
            create: {
              type: LayoutAnimation.Types.easeInEaseOut,
              property: LayoutAnimation.Properties.opacity,
            },
            update: {type: LayoutAnimation.Types.easeInEaseOut},
          });
          break;
        case 'spring':
          if (noScrollView) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
          } else {
            LayoutAnimation.configureNext({
              duration: 300,
              create: {
                type: LayoutAnimation.Types.spring,
                property: LayoutAnimation.Properties.opacity,
              },
              update: {type: LayoutAnimation.Types.spring},
            });
          }
          break;
      }
    } catch (e) {
      console.log(e);
    }
  }

  CreditCardTransactionType(type) {
    // item category
    // Purchase Code : 0001, 0002, 0003, 0004, 0007, 0008, 0071, 0072, 0073, 0074, 0075, 0076, 0077, 0078, 0079, 0080, 0081, 0082
    // ECOMM Code: 0083, 0084, 0085, 0086, 0087, 0088, 0089, 0090, 0091, 0092
    // ATM: 0023, 0024, 0025, 0026, 0029, 0030
    console.log('_____type_______');
    console.log(type);

    switch (type) {
      case '0001' ||
        '0002' ||
        '0003' ||
        '0004' ||
        '0007' ||
        '0008' ||
        '0071' ||
        '0072' ||
        '0073' ||
        '0074' ||
        '0075' ||
        '0076' ||
        '0077' ||
        '0078' ||
        '0079' ||
        '0080' ||
        '0037' ||
        '0035' ||
        '0081' ||
        '0082':
        return 'Purchase Code';
        break;
      case '0083' ||
        '0084' ||
        '0085' ||
        '0086' ||
        '0087' ||
        '0088' ||
        '0089' ||
        '0090' ||
        '0091' ||
        '0092':
        return 'ECOMM Code ';
        break;
      case '0023' || '0024' || '0025' || '0026' || '0029' || '0030':
        return 'ATM';
        break;
      default:
        return 'Purchase';
        break;
    }
  }

  ColorCode(cardStatus: string): string {
    switch (cardStatus) {
      case '03' || '04' || '05' || '07' || '08' || '23' || '24' || '30' || '06':
        return 'red';
      default:
        return 'black';
    }
  }

  SendWhatsappMessage(phone: string, message: string): void {
    Linking.openURL(`whatsapp://send?text=${message}&phone=${phone}`);
  }

  PasscodeValidation(passcode: string): boolean {
    //check same number
    const sequenceCheck = '0123456789012345789';
    const sameNumRegExp = new RegExp('^([0-9])\\1*$');
    return (
      sameNumRegExp.test(passcode) === false &&
      sequenceCheck.indexOf(passcode) === -1
    );
  }

  search(cardsListDetail, accountDetailsList) {
    // const cardsListDetail = [];
    // const accountDetailsList = [];
    const cardsListLinked = [];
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
        },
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

  AddToAppleWallet(name, cardSuffix, withExecute: boolean, callback): boolean {
    if (this.IsIOS() === false) {
      callback(false);
      return;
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
  ): boolean {
    NativeModules.AppleWallet.ConfirmRequest(
      activationData,
      encryptedPassData,
      wrappedKey,
      ephemeralPublicKey,
      (result) => {
        console.log('RESULT: ', result);
      },
    );
  }
}

module.exports = Functions;
