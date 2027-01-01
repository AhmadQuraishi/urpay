import type {APIResponseStructureType, APIResponseType} from 'urpay/utils/types';
import type {
  ExecuteEsimAddOnsResType,
  ExecuteEsimReqType,
  ExecuteEsimResType,
  GetEsimCountryListResType,
  GetEsimNetworksListReqType,
  GetEsimNetworksListResType,
  GetEsimPackagesListResType,
  GetEsimRegionsLisListResType,
  GetHoiCountryListReqType,
  GetHoiCountryListResType,
  GetOrderedeSIMReqType,
  GetOrderedeSIMResType,
  GetPackagesConsumptionReqType,
  GetPackagesConsumptionResType,
  GetProductDescriptionReqType,
  GetProductDescriptionResType,
  GetProductsByNumberReqType,
  GetProductsByNumberResType,
  GetProviderProductsReqType,
  GetProviderProductsResType,
  HoiProvidersReqType,
  HoiProvidersResType,
  ValidateEsimAddOnsReqType,
  ValidateEsimAddOnsResType,
  ValidateEsimReqType,
  ValidateEsimResType,
  WalletToHoiTransferExecuteReqType,
  WalletToHoiTransferExecuteResType,
  WalletToHoiTransferValidateReqType,
  WalletToHoiTransferValidateResType,
  GetTransactionsListResType,
  GetTransactionsListReqType,
} from './hoi.types';

class HoiMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getHoiCountryListReq(req: GetHoiCountryListReqType) {
    return req;
  }

  getHoiCountryListRes(
    res: any,
  ): APIResponseType & { body: GetHoiCountryListResType } {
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
      body, //TODO:need to fix
    };
  }

  walletToHoiTransferExecuteReq(req: WalletToHoiTransferExecuteReqType) {
    return {
      walletNumber: req.walletNumber,
      countryCode: req.countryCode,
      providerName: req.providerName,
      productName: req.productName,
      productCode: req.productCode,
      productValue: {
        currency: req.productValue.currency,
        value: req.productValue.value,
      },
      targetMobileNumber: req.targetMobileNumber,
      providerCode: req.providerCode,
    };
  }

  walletToHoiTransferExecuteRes(
    res: any,
  ): APIResponseType & { body: WalletToHoiTransferExecuteResType } {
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
        transactionReferenceNumber: body.transactionReferenceNumber,
        transactionStatus: body.transactionStatus,
        transactionDateTime: body.transactionDateTime,
      },
    };
  }

  hoiProvidersReq(req: HoiProvidersReqType) {
    return req;
  }

  hoiProvidersRes(res: any): APIResponseType & { body: HoiProvidersResType } {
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
        HOICountryProvidersInquiryRs: body.HOICountryProvidersInquiryRs?.map(
          (elm) => ({
            providerCode: elm.providerCode,
            providerName: elm.providerName,
            providerLogos: elm.providerLogos?.map((x) => ({
              x,
            })),
            countryCode: elm.countryCode,
          }),
        ),
      },
    };
  }

  getProviderProductsReq(req: GetProviderProductsReqType) {
    return req;
  }

  getProviderProductsRes(
    res: any,
  ): APIResponseType & { body: GetProviderProductsResType } {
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
      body,
    };
  }

  walletToHoiTransferValidatesReq(req: WalletToHoiTransferValidateReqType) {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.value,
      },
      walletNumber: req.walletNumber,
      countryCode: req.countryCode,
      providerName: req.providerName,
      productName: req.productName,
      productValue: req.productValue,
      destinationMobile: req.destinationMobile,
    };
  }

  walletToHoiTransferValidateRes(
    res: any,
  ): APIResponseType & { body: WalletToHoiTransferValidateResType } {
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
        debitAmount: {
          currency: body.debitAmount.currency,
          value: body.debitAmount.value,
        },
        fees: body.fees?.map((elm) => ({
          category: elm.category,
          feeAmount: {
            currency: elm.feeAmount.currency,
            value: elm.feeAmount.value,
          },
          isVisible: elm.isVisible,
          mode: elm.mode,
          percentage: elm.percentage,
          type: elm.type,
          vatAmount: {
            currency: elm.vatAmount.currency,
            value: elm.vatAmount.value,
          },
        })),
      },
    };
  }

  getProductsByNumberReq(req: GetProductsByNumberReqType) {
    return req;
  }

  getProductsByNumberRes(
    res: any,
  ): APIResponseType & { body: GetProductsByNumberResType } {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        code: res.status.code,
        body: null,
      };
    }

    return {
      withError: false,
      body: body,
    };
  }

  getProductDescriptionRes(
    res: any,
  ): APIResponseType & { body: GetProductDescriptionResType } {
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

  getTransactionsListRes(
    res: any,
  ): APIResponseType & { body: GetHoiCountryListResType } {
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

  esimCountryListRes(res: GetEsimCountryListResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  esimRegionListRes(res: GetEsimRegionsLisListResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  esimPackagesListRes(res: GetEsimPackagesListResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  esimNetworksListReq(req): GetEsimNetworksListReqType {
    return {
      countryCode: req.countryCode,
      packageCode: req.packageCode,
      page: req.page,
      pageSize: req.pageSize,
    };
  }

  esimNetworksListRes(res: GetEsimNetworksListResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  validateEsimReq(req): ValidateEsimReqType {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.value,
      },
      walletNumber: req.walletNumber,
    };
  }

  validateEsimRes(res: ValidateEsimResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  executeEsimReq(req): ExecuteEsimReqType {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.value,
      },
      packageCode: req.packageCode,
      packageName: req.packageName,
      walletNumber: req.walletNumber,
    };
  }

  executeEsimRes(res: ExecuteEsimResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  orderedeSIMReq(req): GetOrderedeSIMReqType {
    return {
      orderReference: req.orderReference,
    };
  }

  orderedeSIMRes(res: GetOrderedeSIMResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getPackagesConsumptionReq(req: GetPackagesConsumptionReqType) {
    return {
      orderReference: req.orderReference,
    };
  }

  getPackagesConsumptionRes(res: GetPackagesConsumptionResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getEsimAddOnsPackagesListRes(res: GetEsimPackagesListResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  validateEsimAddOnsReq(req: ValidateEsimAddOnsReqType) {
    return {
      amount: {
        currency: req.amount.currency,
        value: req.amount.value,
      },
      walletNumber: req.walletNumber,
    };
  }

  validateEsimAddOnsRes(res: ValidateEsimAddOnsResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  executeEsimAddOnsRes(res: ExecuteEsimAddOnsResType) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
}

export default HoiMapping;
