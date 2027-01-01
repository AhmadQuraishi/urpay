// @flow
import WalletMngMapping from './walletMng.mapping';
import type {
  GetTerminalDisplayReqType,
  GetTierDetailsReqType,
  WalletManageReqType,
} from './walletMng.types';
import {Util} from 'urpay/utils';
import type {APIConstantsInterface} from './_constants.types';

import {CallAPITypes} from 'urpay/types';
import {
  GetOutgoingHoldAmountsReqType,
  GetOutgoingHoldTransactionsReqType,
} from './walletMng.types';

class WalletManage extends WalletMngMapping {
  validate: (req: Object) => *;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getWalletDts(req: WalletManageReqType): Promise<any> {
    const FUNCTION_URL = `v1/wallets/${req.walletId}`;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        null,
        {},
        {},
        {},
        req.invalidateCache
      );
      return Promise.resolve(this.getWalletDtsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTerminalDisplay(req: GetTerminalDisplayReqType): Promise<any> {
    const FUNCTION_URL = `v1/terminals/${req.terminalId}/display-profile`;
    const requestData = this.getTerminalDisplayReqMapping(req);
    const msgRqHdr: * = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        null,
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getTerminalDisplayResMapping(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTierDetails(req: GetTierDetailsReqType): Promise<any> {
    const FUNCTION_URL = `v1/tiers/${req.tierId}`;

    const requestData = this.getTierDetailsReqMapping(req);
    const msgRqHdr: * = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        null,
        msgRqHdr,
        requestData,
        {},
        req?.invalidateCache
      );
      return Promise.resolve(
        this.getTierDetailsResMapping(response, req.allowAllTxnGroups)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getIncomingHoldBalance(req: GetHoldBalanceReqType): Promise<any> {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNumber}/hold-credit-transactions`;

    const requestData = this.getHoldBalanceReqMapping(req);
    const msgRqHdr: * = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        null,
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getHoldBalanceResMapping(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOutgoingHoldAmounts(
    req: GetOutgoingHoldAmountsReqType
  ): Promise<any> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/consumers/hold-transactions/amounts',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        null,
        {},
        req
      );
      return Promise.resolve(this.getOutgoingHoldAmountsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOutgoingHoldTransactions(
    req: GetOutgoingHoldTransactionsReqType
  ): Promise<any> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/consumers/hold-transactions',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        null,
        {},
        req
      );
      return Promise.resolve(this.getOutgoingHoldTransactionsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default WalletManage;
