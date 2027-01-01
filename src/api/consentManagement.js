import type {RetrieveConsentsRequestType, CreateConsentsRequestType} from './consentManagement.types';
import ConsentManagementMapping from './consentManagement.mapping';
import type {APIConstantsInterface} from './_constants.types';
import i18n from 'src/i18next/i18n';
import {CallAPITypes} from 'urpay/types';
import { Util } from '../util';
import { isConsentFeatureEnabled } from 'urpay/utils/FUNC/consentUtils';
class ConsentManagement extends ConsentManagementMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;


  constructor(validationFunction: any, callAPI: any, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async inquireConsents(req: RetrieveConsentsRequestType): any {
     const isEnabled = isConsentFeatureEnabled()
    if(!isEnabled){
    return Promise.reject(this.inquireConsentsRes(true))
    }
    const FUNCTION_URL = `v1/consumers/party-consents`;
    const requestData = {};
    const msgRqHdr: APIHeaderType = { lang: i18n.language === 'ar' ? 'AR' : 'EN' };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSENT_MANAGEMENT,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.inquireConsentsRes(response));
    } catch (error) {
      return Promise.reject(error); // Rejecting with the correct error object
    }
  }


  // New createConsumerConsent method
  async createConsumerConsent(req): any {
    const FUNCTION_URL = `v1/consumers/party-consents`;
    const requestData = {
        partyConsents: req.consents,

    };

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSENT_MANAGEMENT,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createConsumerConsentRes(response));
    } catch (error) {
      return Promise.reject(error);
    }
  }
    //to accept or reject
    async updateConsumerConsent(req): any {
    const FUNCTION_URL = `v1/consumers/party-consents`;
    const requestData = {
        partyConsents:req.consents,
    };

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSENT_MANAGEMENT,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createConsumerConsentRes(response));
    } catch (error) {
      return Promise.reject(error);
    }
  }

}

export default ConsentManagement;
