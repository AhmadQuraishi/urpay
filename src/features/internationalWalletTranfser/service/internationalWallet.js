// @flow

import type {APIHeaderType} from 'src/util/types';
import InternationalWalletMapping from './internationalWallet.mapping';
import {CallAPITypes} from 'urpay/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';

class InternationalWallet extends InternationalWalletMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getWallets() {
    const FUNCTION_URL =
      'v1/international/beneficiary-wallet/wallet-configuration/list';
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
        {}
      );
      return Promise.resolve(this.getWalletsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default InternationalWallet;
