// @flow

import type {APIHeaderType, APIResponseType} from '../util/types';
import PaymentsMapping from './payments.mapping';
import type {
  ConfirmCardTopUpReqType,
  ExecuteApplePayReqType,
  InitiateCardTopUpReqType,
  LoyaltyPointTopupConfirmReqType,
  LoyaltyPointTopupInitiateReqType,
  LoyaltyPointTopupValidateReqType,
  ValidateCardTopUpReqType,
  DeleteSavedCardReqType,
  UpdateSavedCardReqType,
  CreateSavedCardReqType,
  GetConsumerSavedCardReqType,
  LoyaltyBalanceReqType,
  UpdateTopupReminderReqType,
  GetTopupReminderNotificationReqType,
  AutoTopupDetailsResType,
  sawaTransactionDetailsReqType,
  UpdateAutoTopupReqType,
  InitiateEnableMITReqType,
  ConfirmEnableMITReqType,
  InitiateEnableMITResType,
  GetTopupReminderNotificationResType,
} from './payments.types';

import type {CallAPITypes} from 'urpay/types';
import {RootReducer} from '../../App';

class Payments extends PaymentsMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: any
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async initiateCardTopUp(req: InitiateCardTopUpReqType): any {
    const FUNCTION_URL = 'v2/topups/card/initiate';

    const requestData = this.initiateCardTopUpReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.initiateCardTopUpRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateCardTopUp(req: ValidateCardTopUpReqType): any {
    const FUNCTION_URL = 'v1/topups/card/validate';

    const requestData = this.validateCardTopUpReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateCardTopUpRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async confirmCardTopUp(req: ConfirmCardTopUpReqType): any {
    const FUNCTION_URL = 'v1/topups/card/confirm';

    const requestData = this.confirmCardTopUpReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.confirmCardTopUpRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeApplePay(req: ExecuteApplePayReqType): any {
    const FUNCTION_URL = 'v1/topups/apple-pay/execute';

    const requestData = this.executeApplePayReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.executeApplePayRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getConsumerSavedCard(req: GetConsumerSavedCardReqType): any {
    const FUNCTION_URL = 'v1/topups/saved-cards';

    const requestData = this.getConsumerSavedCardReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getConsumerSavedCardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteSavedCard(
    req: DeleteSavedCardReqType,
    isAutoTopupCard: boolean
  ): any {
    const FUNCTION_URL = isAutoTopupCard
      ? 'v1/topups/saved-card/delete'
      : `v1/topups/saved-cards/${req.savedCardId}`;

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.deleteSavedCardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateSavedCard(req: UpdateSavedCardReqType): any {
    const FUNCTION_URL = 'v1/topups/saved-cards';

    const requestData = this.updateSavedCardReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateSavedCardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createSavedCard(req: CreateSavedCardReqType): any {
    const FUNCTION_URL = 'v1/topups/saved-cards';

    const requestData = this.createSavedCardReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createSavedCardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async loyaltyPointTopupValidate(
    req: LoyaltyPointTopupValidateReqType,
    cacheProps?: any
  ): any {
    const FUNCTION_URL = 'v2/topups/loyalty-points/validate';

    const requestData = this.loyaltyPointTopupValidateReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        !!cacheProps?.inValidateCache,
        cacheProps?.staleTime
          ? {
              staleTime: cacheProps?.staleTime,
            }
          : {},
        {enabled: !!cacheProps?.enabled || false, TTL: cacheProps?.TTL || 0}
      );
      return Promise.resolve(this.loyaltyPointTopupValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async loyaltyPointTopupInitiat(req: LoyaltyPointTopupInitiateReqType): any {
    const FUNCTION_URL = 'v2/topups/loyalty-points/initiate';
    const requestData = this.loyaltyPointTopupInitiateReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.loyaltyPointTopupInitiateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async loyaltyPointTopupConfirm(req: LoyaltyPointTopupConfirmReqType): any {
    const FUNCTION_URL = 'v2/topups/loyalty-points/confirm';

    const requestData = this.loyaltyPointTopupConfirmReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.loyaltyPointTopupConfirmRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLoyaltyBalance(req: LoyaltyBalanceReqType, cacheProps: any): any {
    const FUNCTION_URL = 'v2/rewards/loyalty-balance';
    const requestData = this.getLoyaltyBalanceReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        !!cacheProps?.invalidateCache,
        cacheProps?.staleTime
          ? {
              staleTime: cacheProps?.staleTime,
            }
          : {},
        {enabled: !!cacheProps?.enabled || false, TTL: cacheProps?.TTL || 0}
      );
      return Promise.resolve(this.getLoyaltyBalanceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSawaTransactionDetails(req: sawaTransactionDetailsReqType): any {
    const FUNCTION_URL = `v1/sawa/wallets/${req.walletNumber}/transactions/${req.transactionReferenceNumber}`;

    const requestData = this.getSawaTransactionDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getSawaTransactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async UpdateTopupReminder(req: UpdateTopupReminderReqType): Promise<any> {
    const FUNCTION_URL = 'v1/topup/reminder';
    const requestData = this.UpdateTopupReminderReq(req);
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.UpdateTopupReminderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetTopupReminderNotification(
    req: GetTopupReminderNotificationReqType
  ): Promise<{body: GetTopupReminderNotificationResType} & APIResponseType> {
    const FUNCTION_URL = `v1/topup/reminder/${req.walletNumber}`;

    const requestData = this.GetTopupReminderNotificationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.GetTopupReminderNotificationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetAutoTopupDetails(): Promise<
    {body: AutoTopupDetailsResType} & APIResponseType,
  > {
    const {UserWallets} = RootReducer.getState();
    const FUNCTION_URL = `v1/topup/card/${UserWallets[0]?.id}`;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {}
      );
      return Promise.resolve(this.GetAutoTopupDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async CancelAutoTopup(): Promise<{body: any} & APIResponseType> {
    const {UserWallets} = RootReducer.getState();
    const FUNCTION_URL = 'v1/topup/card/settings';

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {walletNumber: UserWallets[0].id}
      );
      return Promise.resolve(this.CancelAutoTopupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async InitiateEnableMIT(
    req: InitiateEnableMITReqType
  ): Promise<{body: InitiateEnableMITResType} & APIResponseType> {
    const FUNCTION_URL = 'v1/topup/card/enablement/initiate';

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(this.InitiateEnableMITRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ConfirmEnableMIT(
    req: ConfirmEnableMITReqType
  ): Promise<{body: InitiateEnableMITResType} & APIResponseType> {
    const FUNCTION_URL = 'v1/topup/card/enablement/confirm';

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(this.ConfirmEnableMITRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async UpdateAutoTopup(
    req: UpdateAutoTopupReqType
  ): Promise<{body: UpdateAutoTopupReqType} & APIResponseType> {
    const {UserWallets} = RootReducer.getState();
    const FUNCTION_URL = `v1/topup/card/settings/${UserWallets[0].id}`;

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(this.UpdateAutoTopupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Payments;
