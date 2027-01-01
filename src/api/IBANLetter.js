// @flow

import IBANLetterMapping from './IBANLetter.mapping';
import {CallAPITypes} from 'urpay/types';
import type {APIHeaderType, APIResponseType} from '../util/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';

class IBANLetter extends IBANLetterMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: any,
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async generateIBANLetterRequest(req: any): any {
    const FUNCTION_URL = 'v1/accounts/iban-letter/request';

    const requestData = this.generateIBANLetterRequestReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.IBAN_LETTER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.generateIBANLetterRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default IBANLetter;
