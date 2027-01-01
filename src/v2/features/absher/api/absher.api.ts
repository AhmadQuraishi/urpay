import SharedMapping from 'src/api/index.mapping';
import type {CallAPITypes} from 'src/types';
import type {
  InitiateAbsherReqType,
  InitiateAbsherResType,
  RefreshAbsherReqType,
  RefreshAbsherResType,
  RetrieveAbsherReqType,
  RetrieveAbsherResType,
} from './absher.types';
import type {APIResponseT} from 'src/api/index.types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {APIResponseStructureType} from 'src/util/types';

class AbsherAPI extends SharedMapping {
  callAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validateResponse: (
      req: APIResponseStructureType['header']
    ) => string | null,
    callAPI: CallAPITypes,
    CONSTANTS: APIConstantsInterface
  ) {
    super(validateResponse);
    this.callAPI = callAPI;
    this.CONSTANTS = CONSTANTS;
  }

  async initiateAbsherDigitalCard(
    req: InitiateAbsherReqType
  ): APIResponseT<InitiateAbsherResType> {
    const FUNCTION_URL = 'v1/absher/digital-card/request/create';
    const requestData = {
      poiNumber: req.poiNumber,
    };
    try {
      const response = await this.callAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData
      );
      return Promise.resolve(
        this.apiResponseHandler<InitiateAbsherResType>(response!)
      );
    } catch (e: unknown) {
      return Promise.reject(e);
    }
  }

  async retrieveAbsherDigitalCard(
    req: RetrieveAbsherReqType
  ): APIResponseT<RetrieveAbsherResType> {
    const FUNCTION_URL = 'v1/absher/digital-card/retrieve';
    const requestData = {
      transactionId: req.transactionId,
    };
    try {
      const response = await this.callAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData
      );
      return Promise.resolve(
        this.apiResponseHandler<RetrieveAbsherResType>(response!)
      );
    } catch (e: unknown) {
      return Promise.reject(e);
    }
  }

  async refreshAbsherDigitalCard(
    req: RefreshAbsherReqType
  ): APIResponseT<RefreshAbsherResType> {
    const FUNCTION_URL = 'v1/absher/digital-card/refresh';
    const requestData = {
      transactionId: req.transactionId,
    };
    try {
      const response = await this.callAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData
      );
      return Promise.resolve(
        this.apiResponseHandler<RefreshAbsherResType>(response!)
      );
    } catch (e: unknown) {
      return Promise.reject(e);
    }
  }
}

export default AbsherAPI;
