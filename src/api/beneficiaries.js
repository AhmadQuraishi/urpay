// @flow
import type { APIHeaderType } from '../util/types';
import type { APIConstantsInterface } from './_constants.types';
import type {
  AmendBeneficiaryReqType,
  ConfirmBeneficiaryReqType,
  CreateBeneficiaryReqType,
  DeleteBeneficiaryReqType,
  GetBankFromIFSCReqType,
  GetBeneficiariesReqType,
  GetBeneficiaryDetailsReqType,
  GetCurrencyMappingReqType,
  GetInternationalBankBranchesReqType,
  GetInternationalBankDistrictsReqType,
  GetInternationalBanksReqType,
  GetMTOsOffersReqType,
  GetSupportedMTOsReqType,
  ValidateBeneficiaryReqType,
  ValidateInternationalBeneficiaryReqType,
  CheckBenSanctionedReqType,
} from './beneficiaries.types';
import {
  GetH2HRequiredFieldsReqType,
  ValidateBeneficiaryAccountReqType,
} from './beneficiaries.types';
import BeneficiariesMapping from './beneficiaries.mapping';

import { CallAPITypes } from 'urpay/types';

class Beneficiaries extends BeneficiariesMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getBeneficiaries(req: GetBeneficiariesReqType): any {
    const { invalidateCache = false, ...reqParams } = req;
    const FUNCTION_URL = 'v1/unified/beneficiaries/list';
    const requestData = this.getBeneficiariesReq(reqParams);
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
        requestData,
        undefined,
        invalidateCache
      );
      return Promise.resolve(this.getBeneficiariesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateInternationalBeneficiary(
    req: ValidateInternationalBeneficiaryReqType
  ) {
    const FUNCTION_URL = 'v2/unified/validate-creation';
    const requestData = this.createBeneficiaryReq(req);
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
      return Promise.resolve(
        this.validateInternationalBeneficiaryResponse(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createBeneficiary(req: CreateBeneficiaryReqType): any {
    const FUNCTION_URL = 'v1/unified/beneficiaries/create';
    const requestData = this.createBeneficiaryReq(req);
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
      return Promise.resolve(this.createBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteBeneficiary(req: DeleteBeneficiaryReqType): any {
    const FUNCTION_URL = `v1/unified/beneficiaries/delete/${req.id}`;
    const requestData = this.deleteBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.deleteBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateBeneficiary(req: ValidateBeneficiaryReqType): any {
    const FUNCTION_URL = 'v1/beneficiaries/validate';
    const requestData = this.validateBeneficiaryReq(req);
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
      return Promise.resolve(this.validateBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBeneficiaryDetails(req: GetBeneficiaryDetailsReqType): any {
    const FUNCTION_URL = `v1/unified/beneficiaries/${req.beneficiaryId}`;
    const requestData = this.getBeneficiaryDetailsReq(req);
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
        requestData,
        undefined,
        true
      );
      return Promise.resolve(this.getBeneficiaryDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBankfromIFSC(req: GetBankFromIFSCReqType): any {
    const FUNCTION_URL = `v1/beneficiary/unified-manage/bank-details`;
    const requestData = this.getBankFromIFSCReq(req);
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
        requestData,
        undefined,
        true
      );
      return Promise.resolve(this.getBankFromIFSCRes(response));
    } catch (error) {
      Promise.reject(error);
    }
  }

  async editBeneficiaryDetails(req: any): any {
    const FUNCTION_URL = 'v1/unified/beneficiaries/replace';
    const requestData = this.editBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.editBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ConfirmBeneficiary(req: ConfirmBeneficiaryReqType): any {
    const FUNCTION_URL = 'v1/beneficiaries/confirm';

    const requestData = this.ConfirmBeneficiaryReq(req);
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
      return Promise.resolve(this.ConfirmBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AmendBeneficiary(req: AmendBeneficiaryReqType): any {
    const FUNCTION_URL = 'v1/unified/beneficiaries/amendment';

    const requestData = this.AmendBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.AmendBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSupportedMTOs(req: GetSupportedMTOsReqType): any {
    const FUNCTION_URL = `v1/unified/mtos/${req.countryCode}`;
    const requestData = this.GetSupportedMTOsReq(req);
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
        // {},
        // {},
        // {},
        // {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(this.GetSupportedMTOsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMTOsOffers(req: GetMTOsOffersReqType): any {
    const FUNCTION_URL = `v1/manage-mto/available-offers`;
    const requestData = this.GetMTOsOffersReq(req);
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
      return Promise.resolve(this.GetMTOsOffersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCurrencyMapping(req: GetCurrencyMappingReqType): any {
    const FUNCTION_URL = 'v1/unified/mapped-currencyCode';
    const requestData = this.GetCurrencyMappingReq(req);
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
        requestData,
        {},
        {},
        {},
        { TTL: 60 * 24, enabled: true }
      );
      return Promise.resolve(this.GetCurrencyMappingRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getH2HRequiredFields(req: GetH2HRequiredFieldsReqType): any {
    const FUNCTION_URL = 'v1/h2h/international-transfers/banks-required-fields';
    const requestData = this.GetH2HRequiredFieldsReq(req);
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
      return Promise.resolve(this.GetH2HRequiredFieldsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getH2HWalletRequiredFields(req: any): any {
    const FUNCTION_URL = 'v1/h2h/requiredfields';
    const requestData = this.GetH2HWalletRequiredFieldsReq(req);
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
      return Promise.resolve(this.GetH2HWalletRequiredFieldsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getInternationalBanks(req: GetInternationalBanksReqType): any {
    const FUNCTION_URL = `v1/international-transfers/banks`;
    const requestData = this.getInternationalBanksReq(req);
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
        requestData
      );
      return Promise.resolve(this.getInternationalBanksRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getInternationalBankDistricts(
    req: GetInternationalBankDistrictsReqType
  ): any {
    const FUNCTION_URL = `v1/international-transfers/bank-districts`;
    const requestData = this.getInternationalBankDistrictsReq(req);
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
        requestData
      );

      return Promise.resolve(this.getInternationalBankDistrictsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getInternationalBankBranches(
    req: GetInternationalBankBranchesReqType
  ): any {
    const FUNCTION_URL = `v1/international-transfers/bank-branches`;
    const requestData = this.getInternationalBankBranchesReq(req);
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
        requestData
      );

      return Promise.resolve(this.getInternationalBankBranchesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // ONLY supporting legacy code. Keeping it if any other component is using it. Otherwise safe to delete
  async validateBeneficiaryAccount(
    req: ValidateBeneficiaryAccountReqType
  ): any {
    const FUNCTION_URL = 'v1/transfers/validate/beneficiaries-accounts';
    const requestData = this.validateBeneficiaryAccountReq(req);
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
      return Promise.resolve(this.validateBeneficiaryAccountRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUnifiedBeneficiaryMtoFields(
    req: GetUnifiedBeneficiaryMtoFieldsReqType
  ): any {
    const FUNCTION_URL = `v1/mto-fields`;
    const requestData = this.getUnifiedBeneficiaryMtoFieldsReq(req);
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
      return Promise.resolve(this.getUnifiedBeneficiaryMtoFieldsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFrequentBeneficiaries() {
    const FUNCTION_URL = `v1/unified/most-frequent`;
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getFrequentBeneficiariesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBenSanctionedStatus(req: CheckBenSanctionedReqType): any {
    const FUNCTION_URL = `v1/amlock/sanction-countries/check`;
    const requestData = this.getCheckBenSanctionedReqType(req);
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
      return Promise.resolve(this.getCheckBenSanctionedResType(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Beneficiaries;
