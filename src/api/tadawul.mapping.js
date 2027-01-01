import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {GetPortfolioDetailsResType} from './tadawul.types';

class TadawulMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getPortfoliosResponse(
    res: any,
  ): {body: GetPortfoliosResType | null} & APIResponseType {
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {...res.body, token: httpHeader?.xIdentityToken},
    };
  }

  getPortfolioDetailResponse(
    res: any,
  ): {body: GetPortfoliosResType | null} & APIResponseType {
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: res.body,
    };
  }
}

export default TadawulMapping;
