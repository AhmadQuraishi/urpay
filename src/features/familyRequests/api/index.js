// @flow

import getTestId from 'urpay/utils/getTestId';
import type {APIConstantsInterface} from '../../../api/_constants.types';
import type {CallAPITypes} from '../../../types/api';
import type {APIHeaderType} from '../../../util/types';
import type {
  CreateARBFamilyRequestReqType,
  CreateFamilyRequestReqType,
  CreateFamilyRequestResType,
  GetFamilyRequestDetailsResType,
  GetFamilyRequestsReqType,
  GetFamilyRequestsResType,
  UpdateFamilyMemberKYCReqType,
  UpdateFamilyMemberKYCResType,
  UpdateFamilyRequestReqType,
} from './familyRequests.types';

import FamilyMapping from './familyRequests.mapping';

class FamilyRequest extends FamilyMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async createFamilyRequest(
    req: CreateFamilyRequestReqType
  ): Promise<CreateFamilyRequestResType> {
    const FUNCTION_URL = 'v1/family-requests/create';
    const requestData = this.createFamilyRequestReq(req);
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createFamilyRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createARBFamilyRequest(
    req: CreateARBFamilyRequestReqType
  ): Promise<CreateFamilyRequestResType> {
    const FUNCTION_URL = 'v1/arb-family/family-requests';
    const requestData = this.createARBFamilyRequestReq(req);
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createFamilyRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateFamilyMemberKYC(
    req: UpdateFamilyMemberKYCReqType
  ): Promise<UpdateFamilyMemberKYCResType> {
    const FUNCTION_URL = 'v1/consumers/family-member/kyc';
    const requestData = this.updateFamilyMemberKYCReq(req);
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateFamilyMemberKYCRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFamilyRequests(
    req: GetFamilyRequestsReqType
  ): Promise<GetFamilyRequestsResType> {
    const FUNCTION_URL = 'v1/consumers/family-requests';

    const requestData = this.getFamilyRequestsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getFamilyRequestsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateFamilyRequest(req: UpdateFamilyRequestReqType): any {
    const FUNCTION_URL = `v1/consumers/family-requests/${req.familyRequestId}/update`;

    const requestData = this.updateFamilyRequestReq(req);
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
      return Promise.resolve(this.updateFamilyRequestRes(response));
    } catch (e) {
      Promise.reject(e);
      return e;
    }
  }

  async getFamilyRequestsDetails(
    req: Pick<UpdateFamilyRequestReqType, 'familyRequestId' | 'invalidateCache'>
  ): Promise<GetFamilyRequestDetailsResType> {
    const FUNCTION_URL = `v1/consumers/family-requests/${req.familyRequestId}`;

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        msgRqHdr,
        {},
        {},
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getFamilyRequestsDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default FamilyRequest;
