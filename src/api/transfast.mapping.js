import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  AmendTransFastTransactionReqType,
  CancelTransFastTransferReqType,
  ExecuteTransFastTransferReqType,
  ExecuteTransFastTransferResType,
  GetTransFastPriceEstimateReqType,
  GetTransFastPriceEstimateResType,
  TransFastBanksReqType,
  TransFastBanksResType,
  TransFastBranchesReqType,
  TransFastBranchesResType,
  TransFastCitiesReqType,
  TransFastCitiesResType,
  TransFastPayerIdReqType,
  TransFastRequiredFieldsReqType,
  TransFastRequiredFieldsResType,
  TransFastTransactionDetailsResType,
  ValidateTransFastTransferReqType,
  ValidateTransFastTransferResType,
} from './transfast.types';
import { buildRemittanceEventData, REMITTANCE_DATA } from '../firebase/firebaseAnalytics/analyticApis';

class TransFastMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  transFastPayerIdReq(req: TransFastPayerIdReqType): any {
    return {
      countryisocode: req.countryisocode,
      cityid: req.cityid,
      paymentmodeid: req.paymentmodeid,
      sourcecurrencyisocode: req.sourcecurrencyisocode,
      receivecurrencyisocode: req.receivecurrencyisocode,
      BankID: req.BankID,
    };
  }

  transFastRequiredFieldsReq(req: TransFastRequiredFieldsReqType): any {
    return {
      receiverCountryIsoCode: req.receiverCountryIsoCode,
      receiverCurrencyIsoCode: req.receiverCurrencyIsoCode,
      deliveryOption: req.deliveryOption,
      receiverBankId: req.receiverBankId,
      payerId: req.payerId,
    };
  }

  transFastPayerIdRes(
    res: any,
  ): {body: any} & APIResponseType {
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

  transFastRequiredFieldsRes(
    res: any,
  ): {body: TransFastRequiredFieldsResType} & APIResponseType {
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
      body: body.Transfast,
    };
  }

  transFastBanksReq(req: TransFastBanksReqType): any {
    return {
      countryisocode: req.countryisocode,
    };
  }

  transFastBanksRes(res: any): {body: TransFastBanksResType} & APIResponseType {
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

  transFastCitiesReq(req: TransFastCitiesReqType): any {
    return {
      CountryIsoCode: req.CountryIsoCode,
      CityId: req.CityId,
      BankId: req.BankId,
    };
  }

  transFastCitiesRes(
    res: any,
  ): {body: TransFastCitiesResType} & APIResponseType {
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

  transFastBranchesReq(req: TransFastBranchesReqType): any {
    return {
      CityId: req.CityId,
      BankId: req.BankId,
    };
  }

  transFastBranchesIFSCRes(
    res: any,
  ): {body: TransFastBranchesResType} & APIResponseType {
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
  transFastBranchesRes(
    res: any,
  ): {body: TransFastBranchesResType} & APIResponseType {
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

  getTransFastPriceEstimateReq(req: GetTransFastPriceEstimateReqType): any {
    return {
      receiveCountry: req.receiveCountry,
      deliveryOption: req.deliveryOption,
      receiveCurrency: req.receiveCurrency,
      sendAmount: req.sendAmount,
      receiveAmount: req.receiveAmount,
      promoCode: req.promoCode,
    };
  }

  getTransFastPriceEstimateRes(
    res: any,
  ): {body: GetTransFastPriceEstimateResType} & APIResponseType {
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
        vat: body.vat,
        estimatedExchangeRate: body.estimatedExchangeRate,
        validExchangeRate: body.validExchangeRate,
        sendAmounts: {
          sendAmount: body.sendAmounts.sendAmount,
          sendCurrency: body.sendAmounts.sendCurrency,
          totalSendFees: body.sendAmounts.totalSendFees,
          totalDiscountAmount: body.sendAmounts.totalDiscountAmount,
          totalSendTaxes: body.sendAmounts.totalSendTaxes,
          totalAmountToCollect: body.sendAmounts.totalAmountToCollect,
          markupFees: body.sendAmounts.markupFees,
        },
        receiveAmounts: {
          payoutCurrency: body.receiveAmounts.payoutCurrency,
          totalReceiveFees: body.receiveAmounts.totalReceiveFees,
          totalReceiveTaxes: body.receiveAmounts.totalReceiveTaxes,
          totalReceiveAmount: body.receiveAmounts.totalReceiveAmount,
          totalReceiveAmountIncludeFees:
          body.receiveAmounts.totalReceiveAmountIncludeFees,
        },
      },
    };
  }

  validateTransFastTransferReq(req: ValidateTransFastTransferReqType): any {
    return {
      sourceConsumerId: req.sourceConsumerId,
      sourceWalletNumber: req.sourceWalletNumber,
      deliveryOption: req.deliveryOption,
      sendAmount: req.sendAmount,
      sendAmountIncludingFees: req.sendAmountIncludingFees,
      transactionRequestType: req.transactionRequestType,
      promoCode: req.promoCode,
      purposeOfTransaction: req.purposeOfTransaction,
      receiveCountry: req.receiveCountry,
      beneficiaryId: req.beneficiaryId,
      amlTransactionCheckId: req.amlTransactionCheckId,
      referralCode: req.referralCode,
      remarks: req.remarks,
      receiveCurrency: req.receiveCurrency,
      receiveAmount: req.receiveAmount,
      isGlobalWallet: req.isGlobalWallet,
      transactionScreeningRequestBody: req.transactionScreeningRequestBody,
      vCashAmount: req.vCashAmount,
    };
  }

  validateTransFastTransferRes(
    res: any,
    req:ValidateTransFastTransferReqType,
  ): {body: ValidateTransFastTransferResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);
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
      body,
      token: httpHeader.moneygramSignature,
    };
  }

  executeTransFastTransferReq(req: ExecuteTransFastTransferReqType): any {
    return {
      ...req,
    };
  }

  executeTransFastTransferRes(
    res: any,
    req:ExecuteTransFastTransferReqType
  ): {body: ExecuteTransFastTransferResType} & APIResponseType {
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

  transFastTransactionDetailsReq(
    req: TransFastTransactionDetailsReqType,
  ): any {
  }

  transFastTransactionDetailsRes(
    res: any,
  ): {body: TransFastTransactionDetailsResType} & APIResponseType {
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
        ...body.consumerTransactionInfo,
        beneficiaryDetails: body.beneficiaryDetails,
      },
    };
  }

  cancelTransFastTransferReq(req: CancelTransFastTransferReqType): any {
    return {
      externalTransactionReferenceId: req.externalTransactionReferenceId,
      reversalReason: req.reversalReason,
      transactionReferenceId: req.transactionReferenceId,
    };
  }

  cancelTransFastTransferRes(
    res: any,
  ): {body: CancelTransFastTransferResType} & APIResponseType {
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

  resolveTransfastReq(req: TransFastResolveTransferReqType): any {
    return {
      transactionReferenceNumber: req.transactionReferenceNumber,
      externalTransactionId: req.externalTransactionId,
      walletNumber: req.walletNumber,
      receiver: {
        fullName: req.receiver.fullName,
        countryOfBirth: req.receiver.countryOfBirth,
        nationality: req.receiver.nationality,
        cityOfBirth: req.receiver.cityOfBirth,
        dateOfBirth: req.receiver.dateOfBirth,
      },
    };
  }

  resolveTransfastRes(res: any): {body: TransFastResolveTransferResType} & APIResponseType {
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

  getTransfastAdditionalInfoRes(res: any): {body: TransFastAdditionalInfoResType} & APIResponseType {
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

  amendTransFastTransactionReq(req: AmendTransFastTransactionReqType): any {
    return {
      beneficiaryId: req.beneficiaryId,
      sourceWalletNumber: req.sourceWalletNumber,
      transactionReferenceNumber: req.transactionReferenceNumber,
      receiverInfo: req.receiverInfo,
      transactionInfo: req.transactionInfo,
    };
  }

  amendTransFastTransactionRes(
    res: any,
  ): {body: AmendTransFastTransactionResType} & APIResponseType {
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

export default TransFastMapping;
