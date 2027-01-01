import _ from 'lodash';
import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
import {
  ExecuteH2HTransferReqType,
  ExecuteH2HTransferResType,
  GetH2HBankBranchesListReqType,
  GetH2HBankBranchesListResType,
  GetH2HBanksReqType,
  GetH2HBanksResType,
  GetH2HCountriesReqType,
  GetH2HCountriesResType,
  GetH2HCurrenciesReqType,
  GetH2HCurrenciesResType,
  GetH2HOfflineFxRateReqType,
  GetH2HOfflineFxRateResType,
  GetH2HPaymentMethodsReqType,
  GetH2HPaymentMethodsResType,
  GetH2HPriceEstimateReqType,
  GetH2HPriceEstimateResType,
  H2HCancelReqType,
  ValidateH2HTransferReqType,
  ValidateH2HTransferResType,
} from './tahweelAlrajhi.types';
import {Util} from 'src/util';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import { buildRemittanceEventData, REMITTANCE_DATA } from 'src/firebase/firebaseAnalytics/analyticApis';

class TahweelAlrajhiMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getH2HCountriesReq(req: GetH2HCountriesReqType): any {
    return {
      maximumRecords: req.maximumRecords,
      offset: req.offset,
    };
  }

  getH2HCountriesRes(
    res: any,
  ): {body: GetH2HCountriesResType} & APIResponseType {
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
        sentRecords: body.sentRecords,
        matchedRecords: body.matchedRecords,
        completedFlag: body.completedFlag,
        countriesList: body.countriesList.map((country) => ({
          countryCode: country.countryCode,
          countryISOCode: country.countryISOCode,
          countryName: country.countryName,
        })),
      },
    };
  }

  getH2HCurrenciesReq(req: GetH2HCurrenciesReqType): any {
    return {
      maximumRecords: req.maximumRecords,
      offset: req.offset,
    };
  }

  getH2HCurrenciesRes(
    res: any,
  ): {body: GetH2HCurrenciesResType} & APIResponseType {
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
        sentRecords: body.sentRecords,
        matchedRecords: body.matchedRecords,
        completedFlag: body.completedFlag,
        countryCurrenciesList: body.countryCurrenciesList.map((x) => ({
          currencyCode: x.currencyCode,
          currencyISOCode: x.currencyISOCode,
          currencyName: x.currencyName,
        })),
      },
    };
  }

  getH2HBanksReq(req: GetH2HBanksReqType): any {
    return {
      maximumRecords: req.maximumRecords,
      offset: req.offset,
      countryCode: req.countryCode,
    };
  }

  getH2HBanksRes(res: any): {body: GetH2HBanksResType} & APIResponseType {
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
        sentRecords: body.sentRecords,
        matchedRecords: body.matchedRecords,
        completedFlag: body.completedFlag,
        banksList: body.banksList.map((x) => ({
          bankCode: x.bankCode,
          swiftCode: x.swiftCode,
          routingIndex: x.routingIndex,
          bankName: x.bankName,
        })),
      },
    };
  }

  getH2HPaymentMethodsReq(req: GetH2HPaymentMethodsReqType): any {
    return {
      maximumRecords: req.maximumRecords,
      offset: req.offset,
      countryCode: req.countryCode,
      currencyCode: req.currencyCode,
      bankCode: req.bankCode,
      //deliveryOption: 'ACCOUNT',
    };
  }

  getH2HPaymentMethodsRes(
    res: any,
  ): {body: GetH2HPaymentMethodsResType} & APIResponseType {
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
    let paymentMethodsList = _.filter(
      body.paymentMethodsList,
      (paymentMethod) => {
        return (
          paymentMethod.productTypeCode === 'H2H' &&
          (paymentMethod.serviceCode === 'FINH2H' ||
            paymentMethod.serviceCode === 'FINCPU')
        );
      },
    );
    return {
      withError: false,
      body: {
        sentRecords: body.sentRecords,
        matchedRecords: body.matchedRecords,
        completedFlag: body.completedFlag,
        paymentMethodsList: paymentMethodsList.map((x) => ({
          productTypeCode: x.productTypeCode,
          serviceCode: x.serviceCode,
          serviceName: x.serviceName,
        })),
      },
    };
  }

  getH2HBankBranchesListReq(req: GetH2HBankBranchesListReqType): any {
    return {
      beneficiaryCountry: req.beneficiaryCountry,
      routingIndex: req.routingIndex,
      routingCode: req.routingCode,
      beneficiaryBankCode: req.beneficiaryBankCode,
      maximumRecords: 1000,
      offset: 0,
    };
  }

  getH2HBankBranchesListRes(
    res: any,
  ): {body: GetH2HBankBranchesListResType} & APIResponseType {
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
        sentRecords: body.sentRecords,
        matchedRecords: body.matchedRecords,
        completedFlag: body.completedFlag,
        bankBranchesList: body.bankBranchesList.map((x) => ({
          beneficiaryBankABI: x.beneficiaryBankABI,
          beneficiaryBankRoutingCode: x.beneficiaryBankRoutingCode,
          beneficiaryBankName: x.beneficiaryBankName,
          beneficiaryBankCAB: x.beneficiaryBankCAB,
          beneficiaryBankBranch: x.beneficiaryBankBranch,
          beneficiaryBankAddress: x.beneficiaryBankAddress,
          beneficiaryBankCity: x.beneficiaryBankCity,
        })),
        bankCurrenciesList: body.bankCurrenciesList?.map((x) => ({
          currencyCode: x.currencyCode,
          currencyISOCode: x.currencyISOCode,
          currencyName: x.currencyName,
        })),
      },
    };
  }

  getH2HOfflineFxRateReq(req: GetH2HOfflineFxRateReqType): any {
    return {
      fromCurrency: req.fromCurrency,
      toCurrency: req.toCurrency,
    };
  }

  getH2HOfflineFxRateRes(
    res: any,
  ): {body: GetH2HOfflineFxRateResType} & APIResponseType {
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
        fxRate: body.fxRate,
      },
    };
  }

  validateH2HTransferReq(req: ValidateH2HTransferReqType): any {
    return {
      amlTransactionCheckId: req.amlTransactionCheckId,
      sourceAmount: {
        currency: req.sourceAmount.currency,
        value: req.sourceAmount.value,
      },
      targetAmount: {
        currency: req.targetAmount.currency,
        value: req.targetAmount.value,
      },
      sourceWalletNumber: req.sourceWalletNumber,
      transactionRequestType: req.transactionRequestType,
      targetBeneficiaryId: req.targetBeneficiaryId,
      purposeOfTransfer: req.purposeOfTransfer,
      targetCountry: req.targetCountry,
      sendAmountIncludingFees: req.sendAmountIncludingFees,
      referralCode: req.referralCode,
      receiveAmount: req.receiveAmount,
      ...(req.isGlobalWallet ? { isGlobalWallet: true } : {}),
      vCashAmount: req.vCashAmount,
    };
  }

  validateH2HTransferRes(
    res: any,req:ValidateH2HTransferReqType
  ): {body: ValidateH2HTransferResType} & APIResponseType {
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

  executeH2HTransferReq(req: ExecuteH2HTransferReqType): any {
    return req;
  }

  executeH2HTransferRes(
    res: any,
    req:ValidateH2HTransferReqType
  ): {body: ExecuteH2HTransferResType} & APIResponseType {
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
      body: {
        transactionReferenceId: body.transactionReferenceId,
        referenceNumber: body.referenceNumber,
        transactionDateTime: body.transactionDateTime,
        transactionRequestType: body.deliveryOption,
        TotalAmount: body.TotalAmount,
        vCashAmount: body.vCashAmount,
        netAmount: body.netAmount,
      },
    };
  }

  getH2HPriceEstimateReq(req: GetH2HPriceEstimateReqType): any {
    return {
      targetCountry: req.targetCountry,
      targetCurrency: req.targetCurrency,
      SourceAmount: req.sourceAmount,
      TargetAmount: req.targetAmount,
      transactionRequestType: req.transactionRequestType,
      walletNumber: req.walletNumber,
    };
  }

  getH2HPriceEstimateRes(
    res: any,
  ): {body: GetH2HPriceEstimateResType} & APIResponseType {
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
        ...body,
        fees: body.fees?.map((x) => ({
          category: x.beneficiaryBankABI,
          feeAmount: {
            currency: x.feeAmount.currency,
            value: x.feeAmount.value,
          },
          isVisible: x.isVisible,
          mode: x.mode,
          percentage: x.percentage,
          type: x.type,
          vatAmount: {
            currency: x.vatAmount.currency,
            value: x.vatAmount.value,
          },
        })),
        debitAmount: body.debitAmount,
        totalCreditAmount: body.totalCreditAmount,
        totalDebitAmount: body.totalDebitAmount,
        foreignCurrencyAmount: body.foreignCurrencyAmount,
        foreignCurrency: body.foreignCurrency,
        fxRate: body.fxRate,
        foreignCurrencyAmountIncludeFees: body.foreignCurrencyAmountIncludeFees,
      },
    };
  }

  amendH2HTransactionRes(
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

  H2HCancelTransferReq(req: H2HCancelReqType): any {
    return {
      ...req,
      transactionTimestamp: req.transactionTimestamp || new Date().toISOString(),
      customerCancellationReason: req.customerCancellationReason ||
        Util.Constants.MONEY_GRAM_CANCEL_REASON.find(v => v.value === req.customerCancellationCode)?.label,
      customerCancellationCode: Util.Constants.MONEY_GRAM_CANCEL_CODE.find(v => v.value === req.customerCancellationCode)?.code,
      reversalReason: req.customerCancellationCode,
    };
  }

  H2HCancelTransferRes(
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
}

export default TahweelAlrajhiMapping;
