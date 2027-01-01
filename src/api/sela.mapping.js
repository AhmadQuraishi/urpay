// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import {
  GetSelaQRListReqType,
  GetSelaQRListResType,
  UpdateSelaQRReqType,
  UpdateSelaQRResType,
  AddSelaQRReqType,
  AddSelaQRResType,
  ValidateWalletToSelaTransferReqType,
  ValidateWalletToSelaTransferResType,
  ExecuteWalletToSelaTransferResType,
  ExecuteWalletToSelaTransferReqType,
  DeleteSelaQRReqType,
  DeleteSelaQRResType,
  GetSelaQRDetailsReqType,
  GetSelaQRDetailsResType,
} from './sela.types';
import {RootReducer} from '../../App';
class SelaMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getSelaQRListReq(req: GetSelaQRListReqType) {
    return {
      limit: req.limit,
      offset: req.offset,
      selaQRGuid: req.selaQRGuid,
    };
  }

  getSelaQRListRes(
    res: any
  ): {body: GetSelaQRListResType | null} & APIResponseType {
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
      count: body.count,
      selaQRResourceList: body.selaQRResourceList.map((element) => ({
        id: element.selaQRGuid,
        selaQRAlias: element.selaQRAlias,
        selaQRGuid: element.selaQRGuid,
      })),
    };
  }

  updateSelaQRReq(req: UpdateSelaQRReqType) {
    return {
      selaQRAlias: req.selaQRAlias,
      selaQRGuid: req.selaQRGuid,
    };
  }

  updateSelaQRRes(res: any): {body: UpdateSelaQRResType} & APIResponseType {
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
      body: {},
    };
  }

  addSelaQRReq(req: AddSelaQRReqType) {
    return {
      selaQRAlias: req.selaQRAlias,
      selaQRGuid: req.selaQRGuid,
    };
  }

  addSelaQRRes(res: any): {body: AddSelaQRResType} & APIResponseType {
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
      body: {balance: body.balance},
    };
  }

  validateWalletToSelaTransferReq(req) {
    const {UserWallets} = RootReducer.getState();
    return {
      selaQRGuid: req.selaQRGuid,
      sourceWalletNumber: UserWallets?.[0]?.id,
      amount: {
        currency: 'SAR',
        value: req.amount.value,
      },
      transactionRequestType: 'COUT_SELA',
    };
  }

  validateWalletToSelaTransferRes(
    res: any
  ): {body: ValidateWalletToSelaTransferResType} & APIResponseType {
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
      body: {
        selaQRCurrentBalance: body.selaQRCurrentBalance,
        fee: body.fees.Item /*body.fees.length
          ? {
              feeAmt: body.fees[0].feeAmount.value,
              feeCurrency: body.fees[0].feeAmount.currency,
              vatAmt: body.fees[0].vatAmount.value,
              vatCurrency: body.fees[0].vatAmount.currency,
            }
          : {
              feeAmt: 0,
              feeCurrency: 'SAR',
              vatAmt: 0,
              vatCurrency: 'SAR',
            },
        /*fees: body.fees.map((element) => ({
          category: element.category,
          feeAmount: {
            currency: element.feeAmount.currency,
            value: element.feeAmount.value,
          },
          isVisible: res.isVisible,
          mode: res.mode,
          percentage: res.percentage,
          type: res.type,
          vatAmount: {
            currency: res.vatAmount.currency,
            value: res.vatAmount.value,
          },
        })),*/,
      },
    };
  }

  executeWalletToSelaTransferReq(req: ExecuteWalletToSelaTransferReqType) {
    const {UserWallets} = RootReducer.getState();

    return {
      amount: {
        currency: 'SAR',
        value: req.amount.value,
      },
      selaQRGuid: req.selaQRGuid,
      sourceWalletNumber: UserWallets?.[0]?.id,
      transactionRequestType: req.transactionRequestType,
    };
  }

  executeWalletToSelaTransferRes(
    res: any
  ): {body: ExecuteWalletToSelaTransferResType} & APIResponseType {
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
      transactionReferenceId: body.body.transactionReferenceId,
    };
  }

  deleteSelaQRReq(req: DeleteSelaQRReqType) {
    return {
      selaQRGuid: req.selaQRGuid,
    };
  }

  deleteSelaQRRes(res: any): {body: DeleteSelaQRResType} & APIResponseType {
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
      body,
    };
  }

  getSelaQRDetailsReq(req: GetSelaQRDetailsReqType) {
    return {};
  }

  getSelaQRDetailsRes(
    res: any
  ): {body: GetSelaQRDetailsResType | null} & APIResponseType {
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
      balance: body.balance,
    };
  }
}

export default SelaMapping;
