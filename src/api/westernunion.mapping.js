import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {GetWesternUnionEstimateReqType} from './westernunion.types';
import { buildRemittanceEventData, REMITTANCE_DATA } from '../firebase/firebaseAnalytics/analyticApis';

class WesternUnionMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getWUPriceEstimateReq(req: GetWesternUnionEstimateReqType): any {
    return {
      receiveCountry: req.receiveCountry,
      deliveryOption: req.deliveryOption,
      receiveCurrency: req.receiveCurrency,
      sendAmount: req.sendAmount,
      receiveAmount: req.receiveAmount,
      promoCode: req.promoCode,
      beneficiaryId: req.beneficiaryId,
      sourceWalletNumber: req.sourceWalletNumber,
      transactionRequestType: req.transactionRequestType,
    };
  }

  getWUPriceEstimateRes(res: any): {body: any} & APIResponseType {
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

  getWUValidateTransactionRes(res: any,req:any): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    const httpHeader = res.http_header;
    if (validate !== null) {
       analyticsService.logEvent(
      REMITTANCE_DATA.REMITTANCE_VALIDATION_FAILED,
      buildRemittanceEventData(req)
    );
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
   analyticsService.logEvent(
      REMITTANCE_DATA.REMITTANCE_VALIDATION_SUCCESS,
      buildRemittanceEventData(req)
    );
    return {
      withError: false,
      body: body,
      token: httpHeader.moneygramSignature,
    };
  }

  getWUExecuteTransactionRes(res: any,req:any): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
         analyticsService.logEvent(
      REMITTANCE_DATA.REMITTANCE_EXECUTE_FAILED,
      buildRemittanceEventData(req)
    );
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
   analyticsService.logEvent(
      REMITTANCE_DATA.REMITTANCE_EXECUTE_SUCCESS,
      buildRemittanceEventData(req)
    );
    return {
      withError: false,
      body: body,
    };
  }

  getCancelWUTxnReq(req: WUCancelReqType): any {
    return {
      transactionId: req.transactionId,
      reason: req.reason,
      externalTransactionReferenceId: req.externalTransactionReferenceId,
    };
  }

  getRequiredFieldsRes(res: any): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null || !body?.mccdReuiredFields?.requiredFields) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: JSON.parse(body?.mccdReuiredFields?.requiredFields),
    };
  }

  getGenericRes(res: any): {body: any} & APIResponseType {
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

export default WesternUnionMapping;
