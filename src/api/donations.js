import DonationsMapping from './donations.mapping';
import type {APIHeaderType, APIResponseType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';

import i18n from 'i18next';
import type {
  CashBackDonationPreferencesReqType,
  JoodFundTransferExecuteReqType,
  JoodFundTransferValidationReqType,
  JoodFundTransferValidationResType,
  UpdateCashBackDonationPreferencesReqType,
} from './donations.types';

import {CallAPITypes} from 'urpay/types';

class Donations extends DonationsMapping {
  CallAPI: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async JoodFundTransferValidation(
    req: JoodFundTransferValidationReqType,
  ): any {
    const FUNCTION_URL = 'v1/payments/charity/validate';
    const requestData = this.joodFundTransferValidationReq(req);

    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.DONATIONS,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.joodFundTransferValidationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async JoodFundTransferExecute(req: JoodFundTransferExecuteReqType): any {
    const FUNCTION_URL = 'v1/payments/charity/execute';

    const requestData = this.joodFundTransferExecuteReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.DONATIONS,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.joodFundTransferExecuteRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getCashBackDonationPreferences(
    req: CashBackDonationPreferencesReqType,
  ): any {
    const FUNCTION_URL = 'v1/charity/party-donation-preferences';

    const requestData = this.getCashBackDonationPreferencesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.DONATIONS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getCashBackDonationPreferencesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async updateCashBackDonationPreferences(
    req: UpdateCashBackDonationPreferencesReqType,
  ): any {
    const FUNCTION_URL = 'v1/charity/party-donation-preferences/update';

    const requestData = this.updateCashBackDonationPreferencesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.DONATIONS,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(
        this.updateCashBackDonationPreferencesRes(response),
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetCharityList(req: GetCharityListReqType): any {
    const FUNCTION_URL = 'v1/charity/charities';
    const requestData = this.GetCharityListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.DONATIONS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.GetCharityListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}
export default Donations;
