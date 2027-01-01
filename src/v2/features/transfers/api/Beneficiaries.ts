/**
 * Beneficiaries API
 *
 * Copy of src/api/beneficiaries.js for v2 transfers API.
 * Same structure as BeneficiaryRequiredFields: class extends mapping, CallAPI + CONSTANTS.
 * Original src/api/beneficiaries.js is unchanged.
 */

import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {CallAPITypes} from 'src/types';
import type {APIHeaderType} from 'src/util/types';
import BeneficiariesMapping from './Beneficiaries.mapping';
import type {
  AmendBeneficiaryReqType,
  CheckBenSanctionedReqType,
  ConfirmBeneficiaryReqType,
  CreateBeneficiaryReqType,
  DeleteBeneficiaryReqType,
  GetBankFromIFSCReqType,
  GetBeneficiariesReqType,
  GetBeneficiaryDetailsReqType,
  GetInternationalBankBranchesReqType,
  GetInternationalBankDistrictsReqType,
  GetInternationalBanksReqType,
  ValidateBeneficiaryAccountReqType,
  ValidateBeneficiaryReqType,
  ValidateInternationalBeneficiaryReqType,
} from './Beneficiaries.types';

class Beneficiaries extends BeneficiariesMapping {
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

  async getBeneficiaries(
    req: GetBeneficiariesReqType,
    invalidateCache = false
  ): Promise<any> {
    const FUNCTION_URL = 'v1/unified/beneficiaries/list';
    const requestData = this.getBeneficiariesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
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
  ): Promise<any> {
    const FUNCTION_URL = 'v2/unified/validate-creation';
    const requestData = this.createBeneficiaryReq(req as any);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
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

  async createBeneficiary(req: CreateBeneficiaryReqType): Promise<any> {
    const FUNCTION_URL = 'v1/unified/beneficiaries/create';
    const requestData = this.createBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteBeneficiary(req: DeleteBeneficiaryReqType): Promise<any> {
    const FUNCTION_URL = `v1/unified/beneficiaries/delete/${req.id}`;
    const requestData = this.deleteBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'delete',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.deleteBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateBeneficiary(req: ValidateBeneficiaryReqType): Promise<any> {
    const FUNCTION_URL = 'v1/beneficiaries/validate';
    const requestData = this.validateBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBeneficiaryDetails(req: GetBeneficiaryDetailsReqType): Promise<any> {
    const DETAILS_URL = `v1/unified/beneficiaries/${req.beneficiaryId}`;
    const SANCTION_URL = `v1/amlock/sanction-countries/check`;
    try {
      const [detailsApiRes, sanctionApiRes] = await Promise.all([
        this.CallAPI(
          'get',
          {url: DETAILS_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
          {},
          {},
          this.getBeneficiaryDetailsReq(req),
          undefined,
          true
        ),
        this.CallAPI(
          'post',
          {url: SANCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
          this.getCheckBenSanctionedReqType(req as any),
          {}
        ),
      ]);
      const detailsRes = this.getBeneficiaryDetailsRes(detailsApiRes);
      const sanctionRes = this.getCheckBenSanctionedResType(sanctionApiRes);
      if (detailsRes.withError || sanctionRes.withError) {
        return Promise.resolve(
          detailsRes.withError ? detailsRes : sanctionRes
        );
      }
      return Promise.resolve({
        ...detailsRes,
        body: {
          ...detailsRes.body,
          isSanction: sanctionRes?.body?.isSanction,
          sanctionToken: sanctionRes?.body?.sanctionToken,
        },
      });
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBankfromIFSC(req: GetBankFromIFSCReqType): Promise<any> {
    const FUNCTION_URL = `v1/beneficiary/unified-manage/bank-details`;
    const requestData = this.getBankFromIFSCReq(req as any);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData,
        undefined,
        true
      );
      return Promise.resolve(this.getBankFromIFSCRes(response));
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async editBeneficiaryDetails(req: any): Promise<any> {
    const FUNCTION_URL = 'v1/unified/beneficiaries/replace';
    const requestData = this.editBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.editBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ConfirmBeneficiary(req: ConfirmBeneficiaryReqType): Promise<any> {
    const FUNCTION_URL = 'v1/beneficiaries/confirm';
    const requestData = this.ConfirmBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.ConfirmBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AmendBeneficiary(req: AmendBeneficiaryReqType): Promise<any> {
    const FUNCTION_URL = 'v1/unified/beneficiaries/amendment';
    const requestData = this.AmendBeneficiaryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.AmendBeneficiaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getInternationalBanks(req: GetInternationalBanksReqType): Promise<any> {
    const FUNCTION_URL = `v1/international-transfers/banks`;
    const requestData = this.getInternationalBanksReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.WALLET},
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
  ): Promise<any> {
    const FUNCTION_URL = `v1/international-transfers/bank-districts`;
    const requestData = this.getInternationalBankDistrictsReq(req as any);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.WALLET},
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
  ): Promise<any> {
    const FUNCTION_URL = `v1/international-transfers/bank-branches`;
    const requestData = this.getInternationalBankBranchesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.WALLET},
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getInternationalBankBranchesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateBeneficiaryAccount(
    req: ValidateBeneficiaryAccountReqType
  ): Promise<any> {
    const FUNCTION_URL = 'v1/transfers/validate/beneficiaries-accounts';
    const requestData = this.validateBeneficiaryAccountReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateBeneficiaryAccountRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFrequentBeneficiaries(): Promise<any> {
    const FUNCTION_URL = `v1/unified/most-frequent`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getFrequentBeneficiariesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBenSanctionedStatus(req: CheckBenSanctionedReqType): Promise<any> {
    const FUNCTION_URL = `v1/amlock/sanction-countries/check`;
    const requestData = this.getCheckBenSanctionedReqType(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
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
