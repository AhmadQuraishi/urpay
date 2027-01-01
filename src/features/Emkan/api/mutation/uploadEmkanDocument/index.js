//@flow

import type {
  UploadEmkanDocumentReqType,
  UploadEmkanDocumentResType,
} from './quryType';
import type {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import type {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import FunctionURL from '../../constant';

class UploadEmkanDocument extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async uploadEmkanDocument(req: UploadEmkanDocumentReqType): any {
    const requestData = this.uploadEmkanDocumentReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FunctionURL.UPLOAD_EMKAN_DOCUMENT_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.uploadEmkanDocumentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default UploadEmkanDocument;
