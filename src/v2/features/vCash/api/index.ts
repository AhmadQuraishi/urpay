import moment from 'moment';
import type { APIConstantsInterface } from 'src/api/_constants.types';
import SharedMapping from 'src/api/index.mapping';
import type { APIResponseT } from 'src/api/index.types';
import type { CallAPITypes } from 'src/types';
import type { APIResponseStructureType } from 'src/util/types';
import VCashUtils from '../utils';
import type { VCashJourneyOverview } from './types';

type VCashCallAPI = (
  ...args: Parameters<CallAPITypes>
) => Promise<APIResponseStructureType>;

export default class VCashAPI extends SharedMapping {
  CallAPI: VCashCallAPI;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: SharedMapping['validate'],
    callAPI: VCashCallAPI,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getJourneyOverview(
    invalidateCache = false
  ): APIResponseT<VCashJourneyOverview> {
    const response = await this.CallAPI(
      'get',
      {
        url: 'v1/cashback/vcash-journey/overview',
        type: this.CONSTANTS.API_URL_TYPES.API_C,
      },
      {},
      {},
      {},
      {},
      invalidateCache
    );
    return this.apiResponseHandler<VCashJourneyOverview>(response);
  }
}
