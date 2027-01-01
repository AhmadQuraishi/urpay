// @flow

import type {APIHeaderType} from '../util/types';
import TransfersMapping from './transfers.mapping';
import type {
  CardTransactionDetailsReqType,
  GetWalletCashbackMonthlyReqType,
  GetWalletCashbackSummaryReqType,
  IReferralCodeGenerateReq,
  referralGiftsHistoryReqType,
  TransactionDetailsReqType,
  TransactionHistoryEnrichedReqType,
  TransactionHistoryReqType,
  WalletToBankValidateReqType,
  WalletToMerchantExecutionReqType,
  WalletToMerchantValidationReqType,
  WalletToMobileExecutionReqType,
  WalletToMobileValidationReqType,
  WalletToWalletValidationReqType,
  PurposeOfTransferReqType,
  PurposeOfTransferListReqType,
  IpsWalletToBankExecuteReqType,
} from './transfers.types';
import {IGetActiveCampaignDetailsReq} from './transfers.types';
import type {APIConstantsInterface} from './_constants.types';

import {CallAPITypes} from 'urpay/types';

class Transfers extends TransfersMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: any
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async walletToWalletValidation(req: WalletToWalletValidationReqType): any {
    const FUNCTION_URL = 'v1/transfers/wallet-to-wallet/validate';

    const requestData = this.walletToWalletValidationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToWalletValidationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToWalletExecution(req: any): any {
    const FUNCTION_URL = 'v3/transfers/wallet-to-wallet/execute';

    const requestData = this.walletToWalletExecutionReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToWalletExecutionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToMerchantValidation(
    req: WalletToMerchantValidationReqType
  ): any {
    const FUNCTION_URL = 'v1/payments/wallet-to-merchant/validate';

    const requestData = this.walletToMerchantValidationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToMerchantValidationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToMerchantExecution(req: WalletToMerchantExecutionReqType): any {
    const FUNCTION_URL = 'v1/payments/wallet-to-merchant/execute';

    const requestData = this.walletToMerchantExecutionReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToMerchantExecutionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToMobileValidation(req: WalletToMobileValidationReqType): any {
    const FUNCTION_URL = 'v1/transfers/wallet-to-mobile/validate';
    const requestData = this.walletToMobileValidationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToMobileValidationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToMobileExecution(req: WalletToMobileExecutionReqType): any {
    const FUNCTION_URL = 'v3/transfers/wallet-to-mobile/execute';

    const requestData = this.walletToMobileExecutionReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToMobileExecutionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async transactionHistory(req: TransactionHistoryReqType): any {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNum}/transactions`;
    const requestData = this.transactionHistoryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.transactionHistoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async transactionHistoryEnriched(
    req: TransactionHistoryEnrichedReqType
  ): any {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNumber}/transactions/enriched`;
    const requestData = this.transactionHistoryEnrichedReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.transactionHistoryEnrichedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async moneyGift(req: TransactionHistoryReqType): any {
    const FUNCTION_URL = 'v3/transfers/money-gift/initiate';
    const requestData = this.moneyGiftReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.moneyGiftRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generatePDF(req: TransactionDetailsReqType): any {
    const FUNCTION_URL = `v1/receipts/transaction-details`;
    const requestData = this.generatePdfReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.generatePdfRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generatePDFRevamp(req: any): any {
    const FUNCTION_URL = `v1/receipts/transaction-details/print`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.generatePdfRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async transactionDetails(
    req: TransactionDetailsReqType,
    enriched?: boolean
  ): any {
    let FUNCTION_URL = `v2/consumers/wallets/${req.walletNumber}/transactions/${req.trxRefNum}`;
    if (enriched) {
      FUNCTION_URL = `${FUNCTION_URL}/enriched`;
    }
    const requestData = this.transactionDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        enriched ? {} : requestData,
        {},
        enriched ? true : false
      );
      return Promise.resolve(this.transactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async transactionDetailsInternational(req: TransactionDetailsReqType): any {
    const FUNCTION_URL = `v1/International/wallets/${req.walletNumber}/International/transactions/${req.trxRefNum}`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.transactionInternationalDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardTransactionDetails(req: CardTransactionDetailsReqType): any {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNumber}/cards/transactions/${req.transactionReferenceNumber}`;
    const requestData = this.cardTransactionDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.cardTransactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToBankValidation(req: WalletToBankValidateReqType): any {
    const FUNCTION_URL = 'v2/cashouts/consumers/iban/validate';

    const requestData = this.walletToBankValidateReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToBankValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToBankExecute(req: WalletToBankValidateReqType): any {
    const FUNCTION_URL = 'v2/cashouts/consumers/iban/execute';

    const requestData = this.walletToBankExecuteReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.walletToBankExecuteRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ipsWalletToBankExecute(req: IpsWalletToBankExecuteReqType): any {
    const FUNCTION_URL = 'v1/cashouts/consumers/ips/execute';

    const requestData = this.ipsLocalTransferExecuteReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.ipsLocalTransferExecuteRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletCashbackSummary(req: GetWalletCashbackSummaryReqType): any {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletId}/transactions/cashback-summary`;
    const requestData = this.walletCashbackSummaryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.walletCashbackSummaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletCashbackMonthly(req: GetWalletCashbackMonthlyReqType): any {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletId}/transactions/cashback-monthly-summary`;
    const requestData = this.walletCashbackMonthlyReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.walletCashbackMonthlyRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async referralGiftsHistory(req: referralGiftsHistoryReqType): any {
    const FUNCTION_URL = 'v1/referral-link/referralGiftsHistory';
    const requestData = this.referralGiftsHistoryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.referralGiftsHistoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async referralCodeGenerate(req: IReferralCodeGenerateReq): any {
    const FUNCTION_URL = 'v1/referral-link/referral-code/generate';
    const requestData = this.referralCodeGenerateReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.referralCodeGenerateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getActiveCampaignDetails(req: IGetActiveCampaignDetailsReq): any {
    const FUNCTION_URL = 'v1/cashback/campaigns/active-campaign';
    const requestData = this.getActiveCampaignDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getActiveCampaignDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCashbackListInquiry(transactionRequestType: string): any {
    const FUNCTION_URL = `v1/cashback/eligible-cashbacks`;
    const requestData = this.getEligibleCashbackReq(transactionRequestType);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        {},
        requestData
      );
      return Promise.resolve(this.getEligibleCashbackRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getIVRCallStatus(req): any {
    const FUNCTION_URL = `v1/consumers/ivr/call-status`;
    const requestData = this.getIVRStatusReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        {},
        requestData,
        {},
        true
      );
      return Promise.resolve(this.getIVRStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPurposeOfTransfer(req: PurposeOfTransferReqType): any {
    const FUNCTION_URL = 'v1/consumers/transactions/latest-info';
    const requestData = this.getPurposeOfTransferReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        {},
        requestData,
      );
      return Promise.resolve(this.getPurposeOfTransferRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPurposeOfTransferList(req: PurposeOfTransferListReqType): any {
    const FUNCTION_URL = 'v1/transfers/transfer-purposes/list';
    const requestData = this.getPurposeOfTransferListReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        {},
        requestData,
      );
      return Promise.resolve(this.getPurposeOfTransferListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Transfers;
