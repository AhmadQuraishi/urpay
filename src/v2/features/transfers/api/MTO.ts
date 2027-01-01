/**
 * MTO API
 *
 * Dedicated API class for MTO / H2H related endpoints.
 * Currently behaves as a thin facade; in later steps we will
 * move the actual MTO calls from `Beneficiaries` into this class.
 */

import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {CallAPITypes} from 'src/types';
import type {APIHeaderType} from 'src/util/types';

import MTOMapping from './MTO.mapping';
import type {
  GetMTOsOffersReqType,
  GetMTOsOffersResType,
  GetSupportedMTOsReqType,
  GetSupportedMTOsResType,
  GetCurrencyMappingReqType,
  GetCurrencyMappingResType,
  GetH2HRequiredFieldsReqType,
  GetH2HRequiredFieldsResType,
  GetUnifiedBeneficiaryMtoFieldsReqType,
  GetUnifiedBeneficiaryMtoFieldsResType,
  GetCashbackListInquiryReqType,
  GetCashbackListInquiryResType,
  GetTransfastFieldsReqType,
  GetTransfastFieldsResType,
  GetH2HFieldsReqType,
  GetH2HFieldsResType,
  GetMoneygramFieldsReqType,
  GetMoneygramFieldsResType,
} from './MTO.types';

class MTO extends MTOMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: (res: any) => string | null,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  /**
   * Get supported MTOs (same implementation as in `Beneficiaries`).
   */
  async getSupportedMTOs(req: GetSupportedMTOsReqType): Promise<any> {
    const FUNCTION_URL = `v1/unified/mtos/${req.countryCode}`;
    const requestData = this.GetSupportedMTOsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetSupportedMTOsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Get MTO offers (same implementation as in `Beneficiaries`).
   */
  async getMTOsOffers(req: GetMTOsOffersReqType): Promise<any> {
    const FUNCTION_URL = `v1/manage-mto/available-offers`;
    const requestData = this.GetMTOsOffersReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetMTOsOffersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Get currency mapping (same implementation as in `Beneficiaries`).
   */
  async getCurrencyMapping(req: GetCurrencyMappingReqType): Promise<any> {
    const FUNCTION_URL = 'v1/unified/mapped-currencyCode';
    const requestData = this.GetCurrencyMappingReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        false,
        {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(this.GetCurrencyMappingRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Get H2H required fields (same implementation as in `Beneficiaries`).
   */
  async getH2HRequiredFields(req: GetH2HRequiredFieldsReqType): Promise<any> {
    const FUNCTION_URL = 'v1/h2h/international-transfers/banks-required-fields';
    const requestData = this.GetH2HRequiredFieldsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetH2HRequiredFieldsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Get unified beneficiary MTO fields (same implementation as in `Beneficiaries`).
   */
  async getUnifiedBeneficiaryMtoFields(
    req: GetUnifiedBeneficiaryMtoFieldsReqType
  ): Promise<any> {
    const FUNCTION_URL = `v1/mto-fields`;
    const requestData = this.getUnifiedBeneficiaryMtoFieldsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getUnifiedBeneficiaryMtoFieldsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Get cashback list inquiry - returns eligible cashbacks for given MTO types.
   */
  async getCashbackListInquiry(
    req: GetCashbackListInquiryReqType
  ): Promise<any> {
    const FUNCTION_URL = `v1/cashback/eligible-cashbacks`;
    const requestData = this.GetCashbackListInquiryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetCashbackListInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * DEPRECATED: Field fetching moved to individual MTO services
   * Use TransFastService.getRequiredFields(), H2HService.getRequiredFields(), MoneyGramService.getRequiredFields()
   */
}

export default MTO;
