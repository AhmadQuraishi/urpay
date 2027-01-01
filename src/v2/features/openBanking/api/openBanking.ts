import type {APIHeaderType} from 'src/util/types';
import {Util} from 'src/util';
import OpenBankingConsentMapping from './openBanking.mapping';
import type {
  getConsentDataReqType,
  updateConsentReqType,
  DashBoardReqType,
  SharedTermsDataReqType,
  RevokeConsentReqType,
} from '../types';

import type {APIConstantsInterface} from 'src/api/_constants.types';

class OpenBankingConsentAPI extends OpenBankingConsentMapping {
  CallAPI: any;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: any, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getConsentData(req: getConsentDataReqType): Promise<any> {
    const FUNCTION_URL = 'v1/open-banking/ais/account-consents/details';
    const requestData = this.consentDataReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OPEN_BANKING_CONSENT,
        },
        requestData,
        {},
        requestData
      );

      return Promise.resolve(this.consentDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateConsent(req: updateConsentReqType): Promise<any> {
    const FUNCTION_URL = 'v1/open-banking/ais/account-consents/authorize';
    const requestData = this.consentDataReq(req as any);
    const body = req?.data;
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OPEN_BANKING_CONSENT,
        },
        body,
        {},
        requestData
      );
      return Promise.resolve(this.updateConsentDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDashBoardData(req: DashBoardReqType): Promise<any> {
    const FUNCTION_URL = 'v1/open-banking-dashboard/ais/account-consents/list';
    const requestData = this.consentDashBoardDataReq(req);

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OPEN_BANKING_CONSENT,
        },
        {},
        {},
        requestData
      );
      return Promise.resolve(this.dashBoardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSharedTermsData(req: SharedTermsDataReqType): Promise<any> {
    const FUNCTION_URL = `v1/open-banking-dashboard/ais/account-consents/${req?.consentId}/details`;

    try {
      // The response carries a single-use X-Consent-Token, so a cached reply
      // would hand back a token the gateway has already consumed - force a
      // fresh network hit (invalidateCache) rather than risking a stale one.
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OPEN_BANKING_CONSENT,
        },
        {},
        {},
        {},
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        true
      );
      return Promise.resolve(this.consentDashBoardDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async revokeConsent(req: RevokeConsentReqType): Promise<any> {
    const FUNCTION_URL = `v1/open-banking-dashboard/ais/account-consents/${req?.consentId}/revoke`;

    const msgRqHdr: APIHeaderType = {
      xConsentToken: req?.xConsentToken,
    };

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.OPEN_BANKING_CONSENT,
        },
        {revokeReason: 'Customer'},
        msgRqHdr
      );

      return Promise.resolve(this.revokeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default OpenBankingConsentAPI;
