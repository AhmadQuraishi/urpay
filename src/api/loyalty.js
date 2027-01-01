import LoyaltyMapping from './loyalty.mapping';
import type {APIHeaderType} from '../util/types';
import type {
  enrollmentReqType,
  getLoyaltyRewardPointReqType,
  loyaltyDetailsReq,
} from './loyalty.types';

class Loyalty extends LoyaltyMapping {
  CallAPI: any;

  constructor(validationFunction: any, callAPI: any, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async enrollmentUser(req: enrollmentReqType): any {
    //  add the path
    const FUNCTION_URL = '/consumer/enroll';

    const requestData = this.loyaltyEnrollmentReq(req);
    console.log('faisal request', requestData);
    const msgRqHdr: APIHeaderType = {};

    // fix the api type
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.LOYALTY,
        },
        requestData,
        msgRqHdr,
      );
      console.log('faisal response', response);
      return Promise.resolve(this.loyaltyEnrollmentRes(response));
    } catch (e) {
      console.log('faisal error', e);
      return Promise.reject(e);
    }
  }
  async loyaltyDetails(req: loyaltyDetailsReq): any {
    // fix the api type
    //  add the path
    const FUNCTION_URL = '/consumer/details-inquiry';

    const requestData = this.loyaltyDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.LOYALTY,
        },
        {},
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.loyaltyDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  //  loyaltyInternalEnrollment
  async loyaltyInternalEnrollment(req: loyaltyDetailsReq): any {
    const FUNCTION_URL = `/internal-enrollment?partyId=${req.partyId}`;

    const requestData = this.loyaltyInternalEnrollmentReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.LOYALTY,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.loyaltyInternalEnrollmentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLoyaltyRewardPoint(req: getLoyaltyRewardPointReqType): any {
    const FUNCTION_URL = `/consumer/${req.ARGId}/reward-points`;

    const requestData = this.getLoyaltyRewardPointReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.LOYALTY,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getLoyaltyRewardPointReq(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Loyalty;
