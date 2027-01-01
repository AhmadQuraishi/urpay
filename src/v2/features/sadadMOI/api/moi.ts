import {
  MOI_BILLERS,
  MOI_SERVICES,
} from 'src/v2/features/sadadMOI/util/constants';

import SharedMapping from 'src/api/index.mapping';
import {Util} from 'src/util';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {APIResponseT} from 'src/api/index.types';
import type {CallAPITypes} from 'src/types';

import {
  ExecuteSadadMOIBillPaymentReqType,
  GetSadadMOIBillersControllerResType,
  GetSadadMOIBillersControllerServiceResType,
  GetSadadMOIBillersListResType,
  RefundSadadMOIBillPaymentReqType,
  SadadMOIBillersControllerReqType,
  SadadMOIBillersControllerServiceReqType,
  SadadMOIFeeResType,
  SadadMOIFeesReqType,
} from './moi.types';
import type {MOIInterface} from './moi.types';

class MOI extends SharedMapping implements MOIInterface {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: any, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async GetSadadMOIBillersList(): APIResponseT<GetSadadMOIBillersListResType> {
    const FUNCTION_URL = 'v1/moi-sadad/billers';
    const requestData = {};
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        msgRqHdr,
        requestData,
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        false,
        {},
        {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(
        this.apiResponseHandler<GetSadadMOIBillersListResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetSadadMOIBillersController(
    req: SadadMOIBillersControllerReqType
  ): APIResponseT<GetSadadMOIBillersControllerResType> {
    const FUNCTION_URL = `v1/moi-sadad/billers/${req.billerId}`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        {},
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        false,
        {},
        {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(
        this.apiResponseHandler<GetSadadMOIBillersControllerResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // Helper function to check for traffic violation payment
  isTrafficViolationPayment(req: SadadMOIFeesReqType): boolean {
    return (
      req?.billerID === MOI_BILLERS.TRAFFIC_VIOLATION &&
      req?.serviceID === MOI_SERVICES.VIOLATOR_ID
    );
  }

  async ExecuteSadadMOIBillPayment(
    req: ExecuteSadadMOIBillPaymentReqType
  ): APIResponseT<any> {
    let FUNCTION_URL = 'v1/moi-sadad-payments/execute';
    const body = req;

    if (this.isTrafficViolationPayment(req)) {
      const queryParams = new URLSearchParams({
        firstServiceAttributeKey: body.firstServiceAttributeKey,
        firstServiceAttributeValue: body.firstServiceAttributeValue,
      }).toString();

      FUNCTION_URL = `v1/moi-sadad-payments/traffic-violations/execute?${queryParams}`;

      // Remove the keys from the body
      delete body.firstServiceAttributeKey;
      delete body.firstServiceAttributeValue;
    }

    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        body,
        msgRqHdr,
        {},
        {timeout: Util.RemoteConfig.getPaymentTimeout()}
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async RefundSadadMOIBillPayment(
    req: RefundSadadMOIBillPaymentReqType
  ): APIResponseT<any> {
    const FUNCTION_URL = 'v1/moi-sadad-payments/refund';
    const body = req;
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        body,
        msgRqHdr,
        {},
        {timeout: Util.RemoteConfig.getPaymentTimeout()}
      );
      return Promise.resolve(this.apiResponseHandler<any>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetSadadMOIFees(
    req: SadadMOIFeesReqType,
    invalidate: boolean
  ): APIResponseT<SadadMOIFeeResType> {
    const FUNCTION_URL = `v1/moi-sadad-payments/${this.isTrafficViolationPayment(req) ? 'traffic-violations/inquiry' : 'service-fees'}`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        {},
        req,
        {},
        invalidate
      );
      return Promise.resolve(
        this.apiResponseHandler<SadadMOIFeeResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetSadadMOIBillersControllerService(
    req: SadadMOIBillersControllerServiceReqType,
    config?: {cancelToken: string}
  ): APIResponseT<GetSadadMOIBillersControllerServiceResType> {
    const FUNCTION_URL = `v1/moi-sadad/billers/services/${req.serviceId}`;
    const requestData = req;
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        msgRqHdr,
        requestData,
        config,
        false,
        {},
        {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(
        this.apiResponseHandler<GetSadadMOIBillersControllerServiceResType>(
          response!
        )
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default MOI;
