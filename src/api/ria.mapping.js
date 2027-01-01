import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {GetRiaPriceEstimateReqType} from './ria.types';

class RiaMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getRiaPriceEstimateReq(req: GetRiaPriceEstimateReqType): any {
    return {
      receiveCountry: req.receiveCountry,
      deliveryOption: req.deliveryOption,
      receiveCurrency: req.receiveCurrency,
      sendAmount: req.sendAmount,
      receiveAmount: req.receiveAmount,
      promoCode: req.promoCode,
    };
  }

  validateRiaTransferRes(res: any): {body: any} & APIResponseType {
    const body = res.body;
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
      body,
      token: httpHeader.moneygramSignature,
    };
  }

  getRiaPriceEstimateRes(res: any): {body: any} & APIResponseType {
    const body = res.body;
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
      body: {
        estimatedExchangeRate: body.estimatedExchangeRate,
        validExchangeRate: body.validExchangeRate,
        sendAmounts: body.sendAmounts,
        receiveAmounts: body.receiveAmounts,
        vat: body.vat,
      },
    };
  }

  executeRiaTransferRes(res: any): {body: any} & APIResponseType {
    const body = res.body;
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
      body: body,
    };
  }

  cancelRiaRes(res) {
    const body = res.body;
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
      body: body,
    };
  }

}

export default RiaMapping;
