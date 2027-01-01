import {CallAPITypes} from 'urpay/types';
import type {APIConstantsInterface} from '../../../../api/_constants.types';
import VerificationMapping from './verification.mapping';
import type {
  IGetNafathRequestStatusTypeReqType,
  IGetNafathRequestStatusTypeResType,
} from './verification.types';
import type {
  APIHeaderType,
  ResponseWrapper,
} from '../../../../types/utils/index';

class Verification extends VerificationMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: (res: any) => string,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getNafathRequestStatus(
    req: IGetNafathRequestStatusTypeReqType
  ): Promise<ResponseWrapper<IGetNafathRequestStatusTypeResType | null>> {
    const FUNCTION_URL = `v1/consumers/nafath-requests/${req.nafathRequestId}/status`;
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = (await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        {},
        msgRqHdr,
        {},
        {},
        true,
        {
          refetchOnWindowFocus: false,
          refetchOnMount: true,
          refetchOnReconnect: true,
          retry: true,
          staleTime: 0,
        }
      )) as any;
      return Promise.resolve(this.getNafathRequestStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Verification;
