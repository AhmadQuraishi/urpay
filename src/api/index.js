// @flow
import axios from 'axios';
import {DeviceEventEmitter, Platform} from 'react-native';
import uuid from 'react-native-uuid';
import {getReadableVersion, getUniqueIdSync} from 'react-native-device-info';
import {stringMd5} from 'react-native-quick-md5';

import Env from '../../env';
import Constants from './_constants';
import Authentication from './authentication';
import Payments from './payments';
import _APIErrorCodes from './_APIErrorCodes';
import type {
  APIHeaderType,
  APIResponseHeaderType,
  GetQueryDataTypes,
} from '../util/types';
import ConsumerMng from './consumerMng';
import Transfers from './transfers';
import Transactions from 'src/v2/features/transactions/apis/transactions';
import WalletManage from './walletMng';
import Notification from './notifications';
import MoneyRequest from './moneyRequest';
import HelpCenter from './helpCenter';
import General from './general';
import Beneficiaries from './beneficiaries';
import Cards from 'src/features/cards/api/cards';
import Moneygram from './moneygram';
import FoodPickup from './foodPickup';
import Sela from './sela';
import BlockedNav from './blockedNav';
import SADADv2 from 'src/v2/features/sadad/api/sadad';
import MOIv2 from 'src/v2/features/sadadMOI/api/moi';
import Splitwise from '../features/Qatta/api/splitwise';
import DynamicVersions from './dynamicVersions';
import Ediyah from './ediyah';
import Marketplace from './marketplace';
import Offer from './offer';
import AccountStatement from './accountStatement';
import IBANLetter from './IBANLetter';
import NGO from 'src/features/foodpickup/api/ngo';
import MarketplaceAPI from 'src/v2/features/marketplace/api/marketplace.api';
import Family from './family';
import Survey from './survey';
import Musand from 'src/features/Musand/service/musand';
import Donations from './donations';
import TahweelAlrajhi from 'src/features/internationalTransfer/api/tahweelAlrajhi';
import Takaful from 'src/features/takaful/api/takaful';
import ARB from './arb';
import _ from 'lodash';
import Tadawul from './tadawul';
import Loyalty from './loyalty';
import SendGift from './sendGift';
import queryClient from '../Query';
import HelpAndSupport from './helpAndSupport';
import {crashlyticsLogs, crashlyticsRecordError, Util} from 'urpay/utils';

import {ReactQueryOptionsTypes} from 'urpay/types';
import ManageMto from './manage-mto';
import TransFast from './transfast';
import {mmkvStorage} from 'urpay/hooks';
import FinancialManager from './financialManager';
import EmkanAPI from 'src/features/Emkan/api';
import ConsentManagement from './consentManagement';
import AppContext from 'urpay/utils/AppContext';
import FamilyRequest from 'src/features/familyRequests/api';
import Games from './games';
import PremiumV2 from 'src/v2/features/premium/api/premium';
import TravelINS from 'src/v2/features/travelINS/api';
import UpdateMobileNumber from './updateMobileNumber';
import Verification from 'src/features/verification/api/verification';
import AbsherAPI from 'src/v2/features/absher/api/absher.api';
import WesternUnion from './westernunion';
import EidAlFitrGame from 'src/features/eidAlFitrGame2025/api/eidAlFitrGame';
import Ria from './ria';
import TMGameAPI from 'src/features/walkingThirtyMinGame/api/tmGame';
import GameContainerAPI from 'src/features/gameContainer/api/gameAPI';
import {HelpCenterAndSupportApi} from 'src/features/helpCenter&Support/api/helpCenterAndSupport.api';
import CashOut from 'src/features/cashout/api';
import TransactionsGame from 'src/features/transactionsGame/api';
import CardScanning from './cardScanning';
import TopUpAPI from 'src/v2/features/topUp/api';
import CardsApi from 'src/v2/features/cards/api';
import DrahimApi from 'src/v2/features/drahim/api';
import InternationalWallet from 'src/features/internationalWalletTranfser/service/internationalWallet';

import SawaRechargeV2 from 'src/v2/features/telecom/features/localRecharge/api/sawaRecharge';
import HoiV2 from 'src/v2/features/telecom/features/internationalRecharge/api/hoi';
import QattaAPI from 'src/v2/features/Qatta/api/qatta';
import OpenBankingConsentAPI from 'src/v2/features/openBanking/api/openBanking';
import PepCrm from './pepCrm';
import PepCrmV2 from 'src/v2/features/kycForm/api/pepCrm';
import {signRequest} from './utils/signRequest';
import {analytics} from 'src/analytics';
import AdvanceSalaryV2 from 'src/v2/features/advanceSalary/api';
import GlobalGifts from 'src/v2/features/globalGifts/api';
import EddQuestionnaire from 'src/v2/features/eddQuestionnaire/api';

import HOIBillsV2 from 'src/v2/features/hoiBills/api/hoiBills';
import VCashAPI from 'src/v2/features/vCash/api';

class API extends _APIErrorCodes {
  CONSTANTS = Constants;
  strapiToken: string = '';
  headerData: APIHeaderType = {};
  NGOHeaderData: {Lat?: string, Lng?: string, Authorization?: string} = {};
  lastLoginDate: Date;
  updateBalanceTimeout = null;
  StorageCacheMap = {};

  /**
   * Helper method to extract user-friendly error message for analytics
   * Converts raw error to localized message shown to user
   */
  getErrorMessageForAnalytics(error: any): string {
    try {
      // Get error code from the caught error
      const errorObj = this.getErrorCodeFromCatch(error);

      if (errorObj?.errorCode) {
        return {...errorObj, statusCode: error?.status};
      }
      // Fallback to error message or description
      return {
        description:
          error?.response?.data?.header?.status?.description ||
          error?.message ||
          'Unknown error',
        errorCode: error?.response?.data?.header?.status?.code,
        statusCode: error?.status,
      };
    } catch (err) {
      console.error('Failed to get error message for analytics:', err);
      return 'Error tracking unavailable';
    }
  }

  getHeader = ({type, url}, header) => {
    if (url.includes('v1/marketplace')) {
      header = {...header, Authorization: AppContext.getDMPAuthorization()};
    } else if (
      url.includes('v1/foodpickup/ngo/initiate-payment') ||
      url.includes('v1/foodpickup/ngo/confirm-payment')
    ) {
      header = {...header, Authorization: AppContext.getNGOAuthorization()};
    }
    return type === Constants.API_URL_TYPES.NGO
      ? this.generateNGOHeader(header)
      : this.generateAPIHeader(header, url, type);
  };

  getQueryData = async ({
    URL,
    apiURL,
    header,
    params = {},
    config = {},
    options = {
      invalidateCache: false,
      reactQueryOptions: {},
    },
  }: GetQueryDataTypes) => {
    return new Promise(async (resolve, reject) => {
      const {invalidateCache, reactQueryOptions} = options;
      const MILLIE_SECOND = 60 * 1000;
      const staleTime =
        Util.RemoteConfig.getReactQueryConfig()?.staleTimeInMiute;

      // remove v1/v2 form the
      let ID = this.getQueryIDName(URL?.path, params);
      let feature = this.getFeatureName(URL?.path);
      queryClient.setDefaultOptions({
        queries: {
          refetchOnWindowFocus: false,
          refetchOnMount: false,
          refetchOnReconnect: false,
          retry: false,
          staleTime: staleTime * MILLIE_SECOND,
          ...reactQueryOptions,
        },
      });

      if (invalidateCache) {
        queryClient?.invalidateQueries({queryKey: [feature, ID]});
      }

      try {
        const response = await queryClient.fetchQuery({
          queryKey: [feature, ID],
          queryFn: async () => {
            return await axios.get(`${URL.base}/${URL.path}`, {
              headers: this.getHeader(apiURL, header),
              params: {...params},
              paramsSerializer: function (params = {}) {
                let qs = '';
                Object.keys(params)?.map((k) => {
                  if (typeof params[k] !== 'undefined' && params[k] !== null) {
                    if (qs.length > 0) {
                      qs = `${qs}&`;
                    }
                    qs += `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`;
                  }
                });
                return qs;
              },
              ...config,
            });
          },
        });

        setTimeout(() => {
          resolve(response);
        }, 10);
      } catch (e) {
        reject(e);
        console.error('react query API', e);
      }
    });
  };

  /**
   * Used to generate API header
   * @param data
   * @returns {{'X-Session-Language': ('EN'|'AR'|string), 'X-Client-Id': string, 'X-Longitude': (number|string), 'X-Security-Token ': (string|string), 'X-Session-Id': string, 'X-Device-Token': (string|string), 'X-Content-Type': string, 'X-Request-Id': string, 'X-Device-Platform': ('Android'|'IOS'|string), 'X-App-Version': (number|string), 'X-Latitude': (number|string), 'X-Client-Secret ': string}}
   */
  generateAPIHeader(data: APIHeaderType, url?: string = '') {
    const getLanguage = () => {
      try {
        const currLang = data.lang || this.headerData.lang;
        if (['AR', 'EN'].includes(currLang?.toLocaleUpperCase())) {
          return currLang;
        }
      } catch (error) {}

      return 'EN';
    };
    const isMarketplaceRequest = url?.includes?.('v1/marketplace') || false;
    const payloadSignature =
      data?.payloadSignature ?? this.headerData?.payloadSignature;
    const isMarketplacePaymentRequest =
      isMarketplaceRequest &&
      (url?.includes?.('/order/payments/initiate') ||
        url?.includes?.('/order/payments/execute'));
    const newHeader = {
      'Content-Type': data?.['Content-Type']
        ? data?.['Content-Type']
        : undefined,
      Accept: data?.Accept ? data?.Accept : undefined,
      'X-Content-Type': 'application/json;charset=UTF-8',
      'X-Request-Id': data?.xRequestId || uuid.v1(),
      ...(isMarketplacePaymentRequest && data?.correlationId
        ? {'X-Correlation-Id': data?.correlationId}
        : {}),
      'X-Session-Id': this.headerData.sessionId,
      'X-Device-Token': data?.deviceToken || this.headerData.deviceToken,
      'X-Device-Id': getUniqueIdSync(),
      'X-Device-Name': this.getDeviceName(),
      'X-Session-Language': getLanguage(), //data.lang || this.headerData.lang || 'EN',
      'X-Device-Platform': Platform.OS === 'ios' ? 'IOS' : 'Android',
      'X-App-Version': getReadableVersion(),
      'X-Latitude': Env.RYADH_LATITUDE || data?.lat || this.headerData.lat,
      'X-Longitude': Env.RYADH_LONGTITUDE || data?.long || this.headerData.long,
      'x-fp-latitude':
        Env.RYADH_LATITUDE || data?.fpLat || this.headerData.fpLat,
      'x-fp-longitude':
        Env.RYADH_LONGTITUDE || data?.fpLong || this.headerData.fpLong,
      'X-Client-Id': Env.X_CLIENT_ID,
      'X-APIC-Client-Id': Env.X_APIC_CLIENT_ID,
      'X-Client-Secret': '64',
      'X-Security-Token':
        data?.securityToken || this.headerData.securityToken || undefined,
      'X-Refresh-Security-Token':
        data?.refreshSecurityToken || this.headerData.refreshSecurityToken,
      'X-OTP-Token': data?.otpToken || this.headerData.otpToken,
      'X-Principle-Id': data?.principleId || this.headerData.principleId,
      'X-Principle-Type': data?.principleType || this.headerData.principleType,
      'X-List-VPAN-Token': data?.cardsToken || this.headerData.cardsToken,
      'X-Encryption-Key':
        data?.cardEncryption || this.headerData.cardEncryption,
      'X-Payload-Signature': this.headerData.moneygramSignature,
      'X-Privilege-Token': this.headerData.xPrivilegeToken,
      'X-IBM-Client-Id': this.headerData.xIBMClientId,
      'X-Aml-Security-Token-V2': this.headerData.xAmlSecurityToken,
      'X-Verification-Token': this.headerData.xVerificationToken,
      'x-payload-signature':
        data.foodPickupSignature ||
        this.headerData.foodPickupSignature ||
        this.headerData.dmpSignature,
      'X-Sanction-Token':
        this.headerData.xSanctionToken || this.headerData['X-Sanction-Token'],
      strapi_token: data.strapiToken === null ? undefined : this.strapiToken,
      VPAN_NFC_Activation_Token:
        data?.NFCActiveToken || this.headerData.NFCActiveToken,
      'X-Push-Notification-OS-Enabled-Flag':
        data?.notificationEnabled ?? this.headerData.notificationEnabled,
      'x-nfc-action': data?.NFCActionType ?? this.headerData.NFCActionType,
      Authorization: data?.Authorization || this.NGOHeaderData.Authorization,
      accessChannel: this.headerData.accessChannel,
      branchCode: this.headerData.branchCode,
      'UCARD-VPAN-TOKEN': data?.ucardToken || this.headerData.ucardToken,
      'X-Identity-Token':
        data?.xIdentityToken || this.headerData?.xIdentityToken,
      'x-user-id': data?.xUserId || this.headerData.xUserId,
      'x-customer-role':
        data?.customerRole || this.headerData.customerRole || undefined,
      'X-Consent-Token': data.xConsentToken || this.headerData.xConsentToken,
      'x-customer-ip-address':
        data.customerIPAddress || this.headerData.customerIPAddress,
      'x-auth-date': data.xAuthDate || this.headerData.xAuthDate,
      'x-customer-user-agent':
        data.xCustomerUserAgent || this.headerData.xCustomerUserAgent,
      'ATM-QR-Token': data.ATMQRToken || this.headerData.ATMQRToken,
      'X-Payment-Signature': data.xPaymentSignature || this.headerData.xPaymentSignature,
      ...(payloadSignature ? {'X-Payload-Signature': payloadSignature} : {}),
      ...(isMarketplaceRequest
        ? {
            'X-Delivery-Lat':
              data.XDeliveryLat ??
              this.headerData?.XDeliveryLat ??
              data.lat ??
              this.headerData?.lat ??
              Env.RYADH_LATITUDE,
            'X-Delivery-Lon':
              data.XDeliveryLon ??
              this.headerData?.XDeliveryLon ??
              data.long ??
              this.headerData?.long ??
              Env.RYADH_LONGTITUDE,
            'x-dmp-return-eligibility-token':
              data.dmpReturnEligibilityToken ||
              this.headerData.dmpReturnEligibilityToken,
          }
        : {}),
    };

    //update previous header if there is any update
    this.headerData = {...this.headerData, data};
    // for (const hed in this.headerData) {
    //     if (this.headerData[hed] === undefined) {
    //         delete this.headerData[hed];
    //     }
    // }
    for (const hed in newHeader) {
      if (newHeader[hed] === undefined) {
        delete newHeader[hed];
      }
    }
    return newHeader;
  }

  generateNGOHeader(newHeader) {
    const header = {
      'Content-Type': 'application/json',
      lang: this?.headerData?.lang?.toLowerCase() || 'en',
      Platform: Platform.OS === 'ios' ? 'IOS' : 'Android',
      appType: 'user',
      version: getReadableVersion(),
      Authorization: AppContext.getNGOAuthorization(),
      Lat: this.NGOHeaderData.Lat || this.headerData.lat.toString(),
      Lng: this.NGOHeaderData.Lng || this.headerData.long.toString(),
    };
    return {...this.NGOHeaderData, ...header};
  }

  setNGOHeaderData(data) {
    this.NGOHeaderData = {...this.NGOHeaderData, ...data};
  }

  getNGOHeaderData(newHeader = {}) {
    return this.generateNGOHeader(newHeader);
  }

  setHeaderData(data: Partial<APIHeaderType>) {
    this.headerData = {...this.headerData, ...data};
  }

  /**
   * clear header data. using when forgot device
   */
  clearHeaderData() {
    this.headerData = {
      lat: this.headerData.lat,
      long: this.headerData.long,
      fpLat: this.headerData.lat,
      fpLong: this.headerData.long,
      lang: this.headerData.lang,
    };
    this.setNGOHeaderData({Authorization: undefined});
  }

  /**
   * used to extract values from the response header. so we can pass it back to the body
   * @param header
   * @returns {{}|{securityToken: *, otpToken: *, forceUpdate: *, sessionId: *, deviceToken: *}}
   */
  getValuesFromHeader(header: any): APIResponseHeaderType {
    if (header) {
      return {
        deviceToken: header['X-Device-Token'.toLowerCase()],
        refreshDeviceToken: header['X-Refresh-Device-Token'.toLowerCase()],
        forceUpdate: header['X-App-Enforce-Update'.toLowerCase()] === 'Y',
        otpToken: header['X-OTP-Token'.toLowerCase()],
        securityToken: header['X-Security-Token'.toLowerCase()],
        refreshSecurityToken: header['X-Refresh-Security-Token'.toLowerCase()],
        sessionId: header['X-Session-Id'.toLowerCase()],
        principleId: header['X-Principle-Id'.toLowerCase()],
        principleType: header['X-Principle-Type'.toLowerCase()],
        cardsToken: header['x-list-vpan-token'.toLowerCase()],
        cardEncryption: header['X-Encryption-Key'.toLowerCase()],
        moneygramSignature: header['X-Payload-Signature'.toLowerCase()],
        xPrivilegeToken: header['X-Privilege-Token'.toLowerCase()],
        xAmlSecurityToken: header['X-Aml-Security-Token-V2'.toLowerCase()],
        xVerificationToken: header['x-verification-token'.toLowerCase()],
        NFCActiveType: header['x-nfc-action'.toLowerCase()],
        NFCActiveToken: header['vpan_nfc_activation_token'.toLowerCase()],
        accessChannel: header['accessChannel'.toLowerCase()],
        branchCode: header['branchCode'.toLowerCase()],
        ucardToken: header['UCARD-VPAN-TOKEN'.toLowerCase()],
        xIdentityToken: header['X-Identity-Token'.toLowerCase()],
        customerRole: header['x-customer-role'.toLowerCase()],
        xConsentToken: header['X-Consent-Token'.toLowerCase()],
        customerIPAddress: header['x-customer-ip-address'.toLowerCase()],
        xAuthDate: header['x-auth-date'.toLowerCase()],
        xCustomerUserAgent: header['x-customer-user-agent'.toLowerCase()],
        ATMQRToken: header['ATM-QR-Token'.toLowerCase()],
        atmQRToken: header['atmQRToken'.toLowerCase()],
        xPaymentSignature: header['X-Payment-Signature'.toLowerCase()],
        dmpReturnEligibilityToken:
          header['x-dmp-return-eligibility-token'.toLowerCase()],
        SadadScheduleSignatureToken: header['x-signature'.toLowerCase()],
        xSanctionToken: header['X-Sanction-Token'.toLowerCase()],
      };
    } else {
      return {};
    }
  }

  randomLetter() {
    return `${Platform.OS} v${Platform.Version}`;
  }

  getDeviceName() {
    const regex = new RegExp('[^a-zA-Z ]');
    // eslint-disable-next-line no-undef
    const valid = regex.test(deviceName);
    if (valid === false) {
      // eslint-disable-next-line no-undef
      return deviceName;
    }
    return `${Platform.OS} v${Platform.Version}`;
  }

  async callAPI(
    type: 'post' | 'put' | 'get' | 'delete',
    apiURL: {url: string, type: string},
    body: any = {},
    header: APIHeaderType = {},
    params: any = {},
    config: any = {timeout: Util.RemoteConfig.getGeneralTimeout()},
    invalidateCache: boolean = false,
    reactQueryOptions: ReactQueryOptionsTypes,
    cacheDiskOptions: {
      enabled: boolean,
      TTL: number,
    } = {enabled: false, TTL: 0}
  ) {
    let request: any;
    const URL = (() => {
      if (!apiURL.type) {
        return {
          base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
          path: apiURL?.url || '',
        };
      }
      switch (apiURL.type) {
        case Constants.API_URL_TYPES.CONSUMER:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.OTP:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.AUTH:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.WALLET:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.NOTIFICATIONS:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.TRANSFERS:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.FOODPICKUP:
          return {
            base: this.CONSTANTS.API_URLS.FOODPICKUP_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.SELA:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.ACCOUNTSTATEMENT:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.IBAN_LETTER:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.MUSAND:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.SADAD:
          return {
            base: this.CONSTANTS.API_URLS.SADAD_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.SPLITWISE:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.TOP_UP:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_TOPUP_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.TOP_UP:
          return {
            base: this.CONSTANTS.API_URLS.TRANSFAST,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.STRAPI:
          return {base: this.CONSTANTS.API_URLS.STRAPI_API, path: apiURL.url};
        case Constants.API_URL_TYPES.BASE_FIREBASE_STORAGE_URL:
          return {
            base: this.CONSTANTS.API_URLS.BASE_FIREBASE_STORAGE_URL,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.GENERAL:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case 'SOUP':
          return {base: 'http://localhost:8080', path: apiURL.url};
        case Constants.API_URL_TYPES.WEATHER:
          return {
            base: 'https://api.openweathermap.org/data/2.5/weather',
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.STRAPI_BLOCKED:
          return {
            base: this.CONSTANTS.API_URLS.STRAPI_BLOCKED,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.DYNAMICVERSIONS:
          return {
            base: this.CONSTANTS.API_URLS.DYNAMIC_VERSIONS,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.EDIYAH:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API, //'https://507c1364-96ed-4a64-bc3b-06776ae96368.mock.pstmn.io',
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.HOI:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.FAMILY:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.NGO:
          return {
            base: this.CONSTANTS.API_URLS.NGO_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.DONATIONS:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.SURVEY:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: 'v1/surveys' + apiURL.url,
          };
        case Constants.API_URL_TYPES.TAKAFUL:
        case Constants.API_URL_TYPES.ARB:
        case Constants.API_URL_TYPES.TADAWUL:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.SENDGIFT:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.HELP_AND_SUPPORT:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };

        case this.CONSTANTS.API_URL_TYPES.LOYALTY:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: 'v1/loyalty' + apiURL.url,
          };
        case Constants.API_URL_TYPES.FINANCIALMANAGER:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.CONSENT_MANAGEMENT:
          //   return {
          //     base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
          //     path: apiURL.url,
          //   };
          // case Constants.API_URL_TYPES.UPDATE_MOBILE_NUMBER:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.GOOGLE_VISION:
          return {
            base: this.CONSTANTS.API_URLS.GOOGLE_VISION_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.GLOBAL_GIFTS:
          return {
            base: this.CONSTANTS.API_URLS.GLOBAL_GIFTS_API,
            path: apiURL.url,
          };
        case Constants.API_URL_TYPES.API_C:
          return {
            base: this.CONSTANTS.API_URLS.API_C,
            path: apiURL.url,
          };
        default:
          return {
            base: this.CONSTANTS.API_URLS.WALLET_CORE_API,
            path: apiURL.url,
          };
      }
    })();

    //check if any of the mapping functions are async function
    if (typeof params?.then === 'function') {
      params = await params;
    }
    if (typeof body?.then === 'function') {
      body = await body;
    }

    const analyticApiReported = analytics.onApiCallingStart(apiURL.url);

    let canSaveInStorage =
      cacheDiskOptions.enabled ||
      URL?.base
        ?.toLocaleLowerCase()
        ?.includes(
          'firebasestorage.googleapis.com/v0/b/urpay-np101.appspot.com/o'
        );
    let cacheDiskKey = null;
    if (canSaveInStorage) {
      cacheDiskKey = this.getQueryIDName(
        URL?.path,
        type === 'get' ? params : body
      );
      if (invalidateCache) {
        this.clearAllExpiredResponse([`CACHE_${cacheDiskKey}`]);
      }

      let res = this.responseFromStorage(cacheDiskKey);

      if (res) {
        return new Promise<{}>((resolve, reject) => {
          let payload = res.data;
          if (apiURL.type === Constants.API_URL_TYPES.FOODPICKUP) {
            const {data, ...rest} = res;
            payload = {body: {data: res.data, ...rest}};
          }
          resolve(payload);
        });
      }
    }

    const getHeader = () => this.getHeader(apiURL, header);

    switch (type) {
      case 'post':
        const requestHeaderPost = getHeader();
        const {headers: signHeadersPost} = await signRequest({
          method: 'post',
          path: URL.path,
          body: body,
          requestHeader: requestHeaderPost,
        });
        request = axios.post(`${URL.base}/${URL.path}`, body, {
          headers: signHeadersPost,

          params: {...params},
          ...config,
        });

        this.invalidatePostUrls(URL.path);

        break;
      case 'put':
        const requestHeaderPut = getHeader();
        const {headers: signHeadersPut} = await signRequest({
          method: 'put',
          path: URL.path,
          body: body,
          requestHeader: requestHeaderPut,
        });
        request = axios.put(`${URL.base}/${URL.path}`, body, {
          headers: signHeadersPut,
          params: {...params},
          ...config,
        });
        this.invalidatePostUrls(URL.path);
        break;
      case 'delete':
        request = axios.delete(`${URL.base}/${URL.path}`, {
          headers: getHeader(),
          params: {...params},
          data: body,
          ...config,
        });
        this.invalidatePostUrls(URL.path);
        break;
      case 'get':
        const enableReactQuery =
          Util.RemoteConfig.getReactQueryConfig()?.enabled;
        if (enableReactQuery) {
          request = this.getQueryData({
            URL,
            apiURL,
            header,
            params,
            config,
            options: {
              invalidateCache: invalidateCache,
              reactQueryOptions: reactQueryOptions,
            },
          });
          break;
        } else {
          request = axios.get(`${URL.base}/${URL.path}`, {
            headers: getHeader(),
            params: {...params},
            paramsSerializer: function (params = {}) {
              let qs = '';
              Object.keys(params)?.map((k) => {
                if (typeof params[k] !== 'undefined' && params[k] !== null) {
                  if (qs.length > 0) {
                    qs = `${qs}&`;
                  }
                  qs += `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`;
                }
              });
              return qs;
            },
            ...config,
          });
          break;
        }
    }
    return new Promise<{}>((resolve, reject) => {
      try {
        const parasValue = params ? JSON.stringify(params) : '';
        crashlyticsLogs(
          `Api Request url: ${apiURL.url}, params: ${parasValue}`
        );
      } catch (e) {}

      request
        .then(
          (response) => {
            try {
              if (!response || (!response.data && response.data !== '')) {
                const error = new Error(
                  `API ERROR: api type: ${type}, url: ${apiURL.url}, status: ${response.status}`
                );
                crashlyticsRecordError(error);
                analytics.logError(error);
                reject({
                  withError: true,
                  errorCode: 'API Connection Issue',
                });
                return;
              }

              response.data.http_header = this.getValuesFromHeader(
                response.headers
              );
              if (canSaveInStorage && cacheDiskKey) {
                let ID = this.getQueryIDName(URL?.path, params);
                let feature = this.getFeatureName(URL?.path);
                this.responseToStorage(
                  cacheDiskKey,
                  response,
                  cacheDiskOptions,
                  ID,
                  feature
                );
              }

              if (type !== 'get' && !this.updateBalanceTimeout) {
                this.updateBalanceTimeout = setTimeout(() => {
                  DeviceEventEmitter.emit(
                    Util.Constants.EVENTS_LIST.ON_POST_REQUEST_COMPLETED,
                    {
                      url: apiURL.url,
                    }
                  );
                  this.updateBalanceTimeout = null;
                }, 5000);
              }

              if (apiURL.type === Constants.API_URL_TYPES.FOODPICKUP) {
                const {data, ...rest} = response;
                resolve({body: {data: response.data, ...rest}});
              } else {
                resolve(response.data);
              }
            } finally {
              analytics.onApiCallingEnd(apiURL.url);
            }
          },
          (e) => {
            //e.response?.data?.header?.status?.code
            if (apiURL.type === Constants.API_URL_TYPES.NGO) {
              e = {
                body: e.response?.data?.body,
                header: {
                  status: e.response?.data?.header?.status?.code,
                  message: e.response?.data?.header?.status?.description,
                },
              };
            }
            if (e?.response?.data?.header?.status?.code === 'E201022') {
              reject(
                DeviceEventEmitter.emit(
                  Util.Constants.EVENTS_LIST.FORCE_FEATURE_UPDATE
                )
              );
            } else {
              reject(this.getErrorCodeFromCatch(e));
            }

            crashlyticsRecordError(e);
            analytics.logError(e);
            analytics.onApiCallingEnd(
              apiURL.url,
              this.getErrorMessageForAnalytics(e)
            );
          }
        )
        .catch((e) => {
          crashlyticsRecordError(e);

          reject({
            withError: true,
            errorCode: 'API - Generic Error',
          });
          console.error('API', e);
          analytics.logError(e);
          analytics.onApiCallingEnd(
            apiURL.url,
            this.getErrorMessageForAnalytics(e)
          );
        });
    });
  }

  getQueryIDName(path = '', params = {}) {
    const pathName = path?.replace(/v[12]\//g, '');
    let hashValue;

    if (_.isEmpty(params)) {
      hashValue = pathName;
    } else {
      hashValue = `${pathName}${this.objectToQueryString(params)}`;
    }

    return stringMd5(hashValue);
  }

  objectToQueryString(obj) {
    return JSON.stringify(obj);
    const keys = Object.keys(obj);
    const keyValuePairs = keys.map((keyValue) => {
      return (
        encodeURIComponent(keyValue) + '=' + encodeURIComponent(obj[keyValue])
      );
    });
    return keyValuePairs.join('&');
  }

  getFeatureName = (path = '') => {
    let i = 0;
    let feature: string | null = null;
    do {
      feature = path.split('/')?.[i++];
    } while (
      ['v1', 'v2', 'v3', 'v4', 'api'].includes(feature || '') &&
      !!feature
    );
    return feature;
  };

  invalidatePostUrls = (path: string) => {
    let feature: string | null = this.getFeatureName(path);
    if (feature) {
      queryClient.invalidateQueries({queryKey: [feature]});
      const mappedCacheKeys = Util.RemoteConfig.getMappedCacheKeys()[feature];
      if (mappedCacheKeys?.length) {
        for (let cacheKey of mappedCacheKeys) {
          queryClient.invalidateQueries({queryKey: [cacheKey]});
        }
      }
    }
    queryClient.invalidateQueries({queryKey: ['consumers']});
    queryClient.invalidateQueries({queryKey: ['transfers']});
    queryClient.invalidateQueries({queryKey: ['sadad']});
    queryClient.invalidateQueries({queryKey: ['International']});
    this.clearAllExpiredResponse([feature]);
  };

  cacheKey = (key, postFix = null) =>
    `CACHE_${key}` + (postFix ? `_${postFix}` : '');

  clearAllExpiredResponse = (forceRemovedKeys = []) => {
    try {
      const now = new Date();
      mmkvStorage.getAllKeys?.()?.map((storageKey) => {
        try {
          if (storageKey.startsWith('CACHE')) {
            const cache =
              this.StorageCacheMap[storageKey] ||
              JSON.parse(mmkvStorage.getString(storageKey));
            const expirationTime = cache?.expirationTime || 0;
            const feature = cache?.feature;

            if (
              forceRemovedKeys?.includes?.(feature) ||
              forceRemovedKeys?.includes?.(storageKey) ||
              expirationTime === 0 ||
              now.getTime() > expirationTime
            ) {
              mmkvStorage.delete(storageKey);
              delete this.StorageCacheMap[storageKey];
              console.log('cache in local storage', 'remove', storageKey);
            } else {
              this.StorageCacheMap[storageKey] = cache;
            }
            if (forceRemovedKeys.includes('devices')) {
              this.StorageCacheMap = {};
            }
          }
        } catch (error) {}
      });
    } catch (error) {}
  };

  responseToStorage = (key, response, cacheDiskOptions, ID, feature) => {
    try {
      const storageKey = this.cacheKey(key);
      const now = new Date();
      const remainingMinutes =
        cacheDiskOptions?.TTL > 0
          ? cacheDiskOptions?.TTL
          : (23 - now.getHours()) * 60 + 60 - now.getMinutes();
      const expirationTime = now.getTime() + remainingMinutes * 60 * 1000;
      const data = {expirationTime, response, ID, feature};
      this.StorageCacheMap[storageKey] = data;
      mmkvStorage.set(storageKey, JSON.stringify(data));
      console.log('cache in local storage', 'add', storageKey);
    } catch (error) {}
  };

  responseFromStorage = (key) => {
    try {
      this.clearAllExpiredResponse();
      const storageKey = this.cacheKey(key);
      const cacheData =
        this.StorageCacheMap[storageKey] ||
        JSON.parse(mmkvStorage.getString(storageKey));
      console.log('cache in local storage', 'get', storageKey);
      return cacheData.response;
    } catch (error) {}
    return null;
  };

  reset = () => {
    if (this.updateBalanceTimeout) {
      clearTimeout(this.updateBalanceTimeout);
    }
  };

  API_Calls = {
    Authentication: new Authentication(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    ConsumerMng: new ConsumerMng(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Payments: new Payments(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    TopUp: new TopUpAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    CardsV2: new CardsApi(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Drahim: new DrahimApi(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    QattaV2: new QattaAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    OpenBankingConsent: new OpenBankingConsentAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Transfers: new Transfers(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Transactions: new Transactions(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    WalletManage: new WalletManage(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Notifications: new Notification(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    MoneyRequest: new MoneyRequest(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    HelpCenter: new HelpCenter(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    HelpCenterAndSupport: new HelpCenterAndSupportApi(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Beneficiaries: new Beneficiaries(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    General: new General(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Cards: new Cards(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    HoiV2: new HoiV2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    MoneyGram: new Moneygram(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Ria: new Ria(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    ManageMTO: new ManageMto(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Transfast: new TransFast(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    WesternUnion: new WesternUnion(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    FoodPickup: new FoodPickup(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Splitwise: new Splitwise(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    SADADv2: new SADADv2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    MOIv2: new MOIv2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Sela: new Sela(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    AccountStatement: new AccountStatement(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    IBANLetter: new IBANLetter(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    BlockedSection: new BlockedNav(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),

    DynamicVersions: new DynamicVersions(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Ediyah: new Ediyah(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Marketplace: new Marketplace(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Offer: new Offer(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    SawaRechargeV2: new SawaRechargeV2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Family: new Family(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Survey: new Survey(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Musand: new Musand(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    InternationalWallet: new InternationalWallet(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Donations: new Donations(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    TahweelAlrajhi: new TahweelAlrajhi(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    NGO: new NGO(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Store: new MarketplaceAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    ARB: new ARB(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Takaful: new Takaful(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Tadawul: new Tadawul(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    SendGift: new SendGift(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Loyalty: new Loyalty(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    HelpAndSupport: new HelpAndSupport(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    FinancialManager: new FinancialManager(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Games: new Games(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    PremiumV2: new PremiumV2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    TravelINS: new TravelINS(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    FamilyRequest: new FamilyRequest(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    UpdateMobileNumber: new UpdateMobileNumber(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Verification: new Verification(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    Absher: new AbsherAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    EidAlFitrGame: new EidAlFitrGame(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    EmkanAPI: new EmkanAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    TMGame: new TMGameAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    ConsentManagement: new ConsentManagement(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    EddQuestionnaire: new EddQuestionnaire(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    GameContainer: new GameContainerAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    CashOut: new CashOut(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    TransactionsGame: new TransactionsGame(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    AdvanceSalaryV2: new AdvanceSalaryV2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    GlobalGifts: new GlobalGifts(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    HOIBillsV2: new HOIBillsV2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    VCash: new VCashAPI(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    CardScanning: new CardScanning(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    PepCrm: new PepCrm(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
    PepCrmV2: new PepCrmV2(
      this.validateResponse,
      this.callAPI.bind(this),
      this.CONSTANTS
    ),
  };
}

export default new API();
export * from './consumerMng.types';
