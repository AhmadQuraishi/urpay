// @flow

import type {
  ValidateWalletContactReqType,
  ValidateWalletContactResType,
  ValidateGiftRequestReqType,
  ValidateGiftRequestResType,
  CreateGiftRequestReqType,
  CreateGiftRequestResType,
  GetGiftRequestReqType,
  GetGiftRequestResType,
} from './types';

/**
 * Gift API Mapping Class
 * Handles request/response transformations following the pattern from musand
 */
class GiftMapping {
  validationFunction: any;

  constructor(validationFunction: any) {
    this.validationFunction = validationFunction;
  }

  /**
   * Validate Wallet Contact
   */
  validateWalletContactReq(req: ValidateWalletContactReqType) {
    return {
      targetMobileNumber: req.targetMobileNumber,
      transactionRequestType: req.transactionRequestType,
    };
  }

  validateWalletContactRes(res: any) {
    const body = res.body;
    const header = res.header;
    const validate = this.validationFunction(header);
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

  /**
   * Validate Gift Request
   */
  validateGiftRequestReq(req: ValidateGiftRequestReqType) {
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

  validateGiftRequestRes(res: any) {
    const body = res.body;
    const header = res.header;
    const validate = this.validationFunction(header);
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

  /**
   * Create Gift Request
   */
  createGiftRequestReq(req: CreateGiftRequestReqType) {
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

  createGiftRequestRes(res: any) {
    const body = res.body;
    const header = res.header;
    const validate = this.validationFunction(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        // IVR requestId is returned in the response header (matches w2w/moneyGift).
        requestId: header?.requestId,
        body,
      };
    }
    return {
      withError: false,
      requestId: header?.requestId,
      body,
    };
  }

  /**
   * Get Gift Request List
   */
  getGiftRequestReq(req: GetGiftRequestReqType) {
    return {
      limit: req.limit,
      offset: req.offset,
      onlyPending: req.onlyPending,
      requestUserRole: req.requestUserRole,
      isAllRequestsCountRequired: req.isAllRequestsCountRequired,
      sortByDate: req.sortByDate,
    };
  }

  getGiftRequestRes(res: any) {
    const body = res.body;
    const header = res.header;
    const validate = this.validationFunction(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    // Transform API response to match GiftRequestType
    const giftRequests = (body?.giftRequests || []).map((item: any) => ({
      giftRequestId: item.requestId,
      giftType: item.giftType,
      giftTheme: item.giftTheme,
      giftMessage: item.giftMessage,
      amount: item.amount?.value || 0,
      currency: item.amount?.currency || 'SAR',
      status: item.status,
      senderName: item.requesterName,
      senderMobile: item.requesterMobileNumber,
      receiverName: item.receiverName,
      receiverMobile: item.receiverMobileNumber,
      createdAt: item.creationDateAndTime,
      expiresAt: item.expirationDateAndTime,
      // Additional fields from API
      receiverLogo: item.receiverLogo,
      requesterLogo: item.requesterLogo,
      claimDateAndTime: item.claimDateAndTime,
      lastUpdateDateAndTime: item.lastUpdateDateAndTime,
    }));
    
    return {
      withError: false,
      body: {
        giftRequests,
        giftRequestsCount: body?.giftRequestsCount || giftRequests.length,
        // Preserve total counts when isAllRequestsCountRequired is true
        totalReceivedRequestsCount: body?.totalReceivedRequestsCount,
        totalSentRequestsCount: body?.totalSentRequestsCount,
      },
    };
  }

  /**
   * Gift Claim Request
   */
  giftClaimReq(req: {action: string; transactionRequestType: string}) {
    return {
      action: req.action,
      transactionRequestType: req.transactionRequestType,
    };
  }

  giftClaimRes(res: any) {
    const body = res.body;
    const header = res.header;
    const validate = this.validationFunction(header);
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

  /**
   * Generic Response Mapper
   */
  getGenericResponse(response: any) {
    return response?.body || {};
  }
}

export default GiftMapping;
