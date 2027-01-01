import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {APIResponseType} from 'src/util/types';
import type {CallAPITypes} from 'src/types';
import SharedMapping from 'src/api/index.mapping';
import type {
  EddQuestionnaireInterface,
  GetEddQuestionnaireResType,
  SaveEddQuestionnaireReqType,
  SaveEddQuestionnaireResponseType,
} from './types.ts';

class EddQuestionnaire
  extends SharedMapping
  implements EddQuestionnaireInterface
{
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getQuestions(
    category: string
  ): Promise<{body: GetEddQuestionnaireResType} & APIResponseType> {
    const FUNCTION_URL = 'v1/questionnaire/questions';
    const requestData = {category};
    const msgRqHdr = {};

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
      return Promise.resolve(this.apiResponseHandler(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async saveResponses(
    req: SaveEddQuestionnaireReqType
  ): Promise<{body: SaveEddQuestionnaireResponseType} & APIResponseType> {
    const FUNCTION_URL = 'v1/questionnaire/Responses';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.apiResponseHandler(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default EddQuestionnaire;
