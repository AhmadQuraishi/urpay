// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import {
  ValidateGiftReqType,
  ValidatWallettoContactReqType,
  GetGiftRequestType,
  giftClaimRequestType,
} from './sendGift.types';

class SendGiftMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  validateGiftReq(req: ValidateGiftReqType) {
    return {
      amount: {currency: req.currency, value: req.value},
      giftMessage: req.giftMessage,
      giftTheme: req.giftTheme,
      giftType: req.giftType,
      sourceWalletNumber: req.sourceWalletNumber,
      targetMobileNumber: req.targetMobileNumber,
      transactionRequestType: req.transactionRequestType,
    };
  }

  validateGiftRes(res: any) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        // Expose IVR requestId (E430191) so the IVR screen can poll call-status.
        requestId: header?.requestId ,
        body: null,
      };
    }
    return {
      withError: false,
      requestId: header?.requestId ,
      body,
    };
  }

  validateWalletContactReq(req: ValidatWallettoContactReqType) {
    return {
      targetMobileNumber: req.targetMobileNumber,
      transactionRequestType: req.transactionRequestType,
    };
  }

  validateWalletContactRes(res: any) {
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

  getGiftReq(req: GetGiftRequestType) {
    return {
      limit: req.limit,
      offset: req.offset,
      onlyPending: req.onlyPending,
      requestUserRole: req.requestUserRole,
      isAllRequestsCountRequired: req.isAllRequestsCountRequired,
      sortByDate: req.sortByDate,
    };
  }

  getGiftRes(res: any) {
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
      body: {...res.body},
    };
  }

  // giftClaim

  giftClaimReq(req: giftClaimRequestType) {
    return {
      action: req.action,
      transactionRequestType: req.transactionRequestType,
    };
  }

  giftClaimRes(res: any) {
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
}

export default SendGiftMapping;
