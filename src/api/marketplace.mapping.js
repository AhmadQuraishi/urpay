// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {GetConsumerDetailsResType} from './consumerMng.types';
import type {
  InitiateURpayMarketpalcePaymentReqType,
  InitiateURpayMarketpalcePaymentResType,
} from './marketplace.types';

class MarketplaceMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  initiateURpayMarketpalcePaymentReq(
    req: InitiateURpayMarketpalcePaymentReqType
  ): any {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.currency,
      },
      externalTransactionId: req.externalTransactionId,
      sourceConusmerWalletNumber: req.sourceConusmerWalletNumber,
    };
  }

  initiateURpayMarketpalcePaymentRes(
    res: any
  ): {body: InitiateURpayMarketpalcePaymentResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeaderToken = res.body.headers['x-otp-token'];
    const tokenSignature = res.body.headers['x-payload-signature'];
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
        otpReference: body.otpReference,
        tokenSignature: tokenSignature,
        otpToken: httpHeaderToken,
      },
    };
  }

  executeURpayMarketpalcePaymentReq(
    req: ExecuteURpayMarketpalcePaymentReqType
  ): any {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.value,
      },
      externalTransactionId: req.externalTransactionId,
      sourceConusmerWalletNumber: req.sourceConusmerWalletNumber,
      otpReference: req.otpReference,
      otpValue: req.otpValue,
    };
  }

  executeURpayMarketpalcePaymentRes(
    res: any
  ): {body: ExecuteURpayMarketpalcePaymentResType} & APIResponseType {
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
        transactionReferenceId: body.transactionReferenceId,
        externalTransactionId: body.externalTransactionId,
      },
    };
  }
}

export default MarketplaceMapping;
