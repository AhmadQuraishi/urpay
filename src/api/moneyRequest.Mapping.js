// @flow

import type {APIResponseStructureType, APIResponseType} from '../util/types';
import moment from 'moment';
import _ from 'lodash';
import {
  MoneyGiftFundTransferReqType,
  MoneyRequestUpdateReqType,
  MoneyRequestUpdateResType,
  MoneyGiftFundTransferResType,
  MoneyRequestListInquiryReqType,
  MoneyRequestListInquiryResType,
  MoneyRequestDetailsInquiryReqType,
  MoneyRequestDetailsInquiryResType,
  MoneyRequestValidateResType,
  MoneyRequestValidateReqType,
  MoneyRequestCreateReqType,
  MoneyRequestCreateResType,
  moneyRequestQRCreateReqType,
  validateAccountForMoneyRequestThroughQRReqType,
  executeMoneyRequestByQRReqType,
  getMoneyRequestDetailsFromQRReqType,
} from './moneyRequest.types';
import {Util} from 'urpay/utils';
import type {
  MoneyRequestBulkReqType,
  SubMoneyRequest,
} from './moneyRequest.types';
import i18n from 'src/i18next/i18n';

class MoneyRequestMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  moneyRequestUpdateReq(req: MoneyRequestUpdateReqType): any {
    return {
      action: req.moneyRequestUpdateDetails.action,
      receiverComments: req.moneyRequestUpdateDetails.receiverComments,
      sourceWalletNumber: req.moneyRequestUpdateDetails.sourceWalletNumber,
    };
  }

  moneyRequestUpdateRes(
    res: any
  ): {body: MoneyRequestUpdateResType} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      requestStatus: body.requestStatus,
    };
  }

  moneyRequestListInquiryReq(req: MoneyRequestListInquiryReqType): any {
    return {
      offset: req.offset,
      limit: req.limit,
      onlyPending: req.onlyPending,
      requesterTerminalId: req?.requesterTerminalId,
      requestUserRole: req.requestUserRole,
    };
  }

  moneyRequestListInquiryRes(res): any {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const list = body.moneyRequests.map((element) => {
      return {
        id: element.id,
        amount: {
          currency: element.amount.currency,
          value: element.amount.value,
        },
        receiverNameAr: element.receiverNameAr,
        receiverNameEn: element.receiverNameEn,
        requestDateAndTime: moment(
          element.requestDateAndTime,
          'YYYY-MM-DD HH:mm:ss.sss'
        ),
        timeFormat: Util.Functions.FormatDateRelativeToToday(
          element.requestDateAndTime
        ),
        receiverLogo: element.receiverLogo,
        receiverMobileNumber: element.receiverMobileNumber,
        requesterMobileNumber: element.requesterMobileNumber,
        requesterLogo: element.requesterLogo,
        requesterNameAr: element.requesterNameAr,
        requesterNameEn: element.requesterNameEn,
        status: element.status,
      };
    });

    return {
      withError: false,
      body: {
        moneyRequests: list,
        moneyRequestsCount: body.moneyRequestsCount,
      },
    };
  }

  moneyRequestDetailsInquiryReq(req: MoneyRequestDetailsInquiryReqType): any {
    return {
      moneyRequestId: req.moneyRequestId,
    };
  }

  moneyRequestDetailsInquiryRes(
    res: any
  ): {body: MoneyRequestDetailsInquiryResType} & APIResponseType {
    const header = res.header;
    const body = res.body;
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
        amount: {
          currency: body.moneyRequest.amount.currency,
          value: body.moneyRequest.amount.value,
        },
        receiverComments: body.moneyRequest.receiverComments,
        receiverLogo: body.moneyRequest.receiverLogo,
        receiverMobileNumber: body.moneyRequest.receiverMobileNumber,
        receiverNameAr: body.moneyRequest.receiverNameAr,
        receiverNameEn: body.moneyRequest.receiverNameEn,
        receiverWalletNumber: body.moneyRequest.receiverWalletNumber,
        requestDateAndTime: moment(
          body.moneyRequest.requestDateAndTime,
          'YYYY-MM-DD HH:mm:ss.sss'
        ),
        requesterLogo: body.moneyRequest.requesterLogo,
        requesterMerchantId: body.moneyRequest.requesterMerchantId,
        requesterMobileNumber: body.moneyRequest.requesterMobileNumber,
        requesterNameAr: body.moneyRequest.requesterNameAr,
        requesterNameEn: body.moneyRequest.requesterNameEn,
        requesterTerminalId: body.moneyRequest.requesterTerminalId,
        requesterWalletNumber: body.moneyRequest.requesterWalletNumber,
        status: body.moneyRequest.status,
        transactionDescription: body.moneyRequest.transactionDescription,
        transactionPurpose: body.moneyRequest.transactionPurpose,
      },
    };
  }

  moneyRequestValidateReq(req: MoneyRequestValidateReqType): any {
    return {
      amount: {
        currency: 'SAR',
        value: req.amount,
      },
      receiverMobileNumber: req.receiverMobileNumber,
      requesterMobileNumber: req.requesterMobileNumber,
      requesterTerminalId: req.requesterTerminalId,
      requesterWalletNumber: req.requesterWalletNumber,
      transactionRequestType:
        req.transactionRequestType ?? 'CONSUMER_MONEY_REQUEST',
    };
  }

  moneyRequestValidateRes(
    res: any
  ): {body: MoneyRequestValidateResType} & APIResponseType {
    const header = res.header;
    const body = res.body;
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
        fees: body.fees.map((element) => ({
          category: element.category,
          feeAmount: {
            currency: element.feeAmount.currency,
            value: element.feeAmount.value,
          },
          percentage: element.percentage,
          type: element.type,
          vatAmount: {
            currency: element.vatAmount.currency,
            value: element.vatAmount.value,
          },
        })),
        receiverLogo: body.receiverLogo,
        receiverNameAr: body.receiverNameAr,
        receiverNameEn: body.receiverNameEn,
      },
    };
  }

  moneyRequestCreateReq(req: MoneyRequestCreateReqType): any {
    return {
      amount: {
        currency: req.currency,
        value: req.amount,
      },
      receiverMobileNumber: req.receiverMobileNumber,
      requesterMobileNumber: req.requesterMobileNumber,
      requesterTerminalId: req.requesterTerminalId,
      requesterWalletNumber: req.requesterWalletNumber,
      transactionDescription: req.transactionDescription,
      transactionPurpose: req.transactionPurpose,
      transactionRequestType: req.transactionRequestType,
      receiverName: req?.receiverName,
    };
  }

  moneyRequestCreateRes(
    res: any
  ): {body: MoneyRequestCreateResType} & APIResponseType {
    const header = res.header;
    const body = res.body;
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
        requestId: body.requestId,
      },
    };
  }

  moneyRequestBulkReq(req: MoneyRequestBulkReqType) {
    return {
      parentTransactionReferenceId: req.parentTransactionReferenceId,
      requesterMobileNumber: req.requesterMobileNumber,
      requesterWalletNumber: req.requesterWalletNumber,
      subMoneyRequests: req.subMoneyRequests.map((x) => {
        const subRequest: SubMoneyRequest = {
          amount: {
            currency: x.amount.currency,
            value: x.amount.value,
          },
          receiverMobileNumber: x.receiverMobileNumber,
        };

        // Only include nationality if it has a truthy value
        if (x.nationality) {
          subRequest.nationality = x.nationality;
        }

        return subRequest;
      }),
      transactionDescription: req.transactionDescription,
      transactionPurpose: req.transactionPurpose,
      transactionRequestType: req.transactionRequestType,
    };
  }

  moneyRequestBulkRes(res: any) {
    const header = res.header;
    const body = res.body;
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
      body: body.subMoneyRequestsResponses.map((x) => ({
        mobile: x.receiverMobileNumber,
        requestId: x.requestId,
        isSuccess: x.statusCode === 'I000000',
      })),
    };
  }
  moneyRequestListSummaryReq(req: {}) {
    return {};
  }
  moneyRequestListSummaryRes(res: *) {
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

  moneyRequestQRCreateReq(req: moneyRequestQRCreateReqType) {
    return {
      expiryDuration: 48,
      requestAmount: req?.amount,
      requesterWalletNumber: req?.walletNumber,
    };
  }
  moneyRequestQRCreateRes(res: *) {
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
  getMoneyRequestDetailsFromQRReq(req: getMoneyRequestDetailsFromQRReqType) {
    return {
      qrMoneyRequestId: req?.qrMoneyRequestId,
    };
  }

  getMoneyRequestDetailsFromQRRes(res: *) {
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

    const getName = (data, lang) => {
      if (lang === 'en') {
        return `${data?.firstNameEn} ${data?.familyNameEn}`;
      }
      return `${data?.firstNameAr} ${data?.familyNameAr}`;
    };

    return {
      withError: false,
      body: {
        amount: body?.requestAmount,
        requesterName:
          i18n.language === 'ar'
            ? getName(body?.requesterNameAr, 'ar')
            : getName(body?.requesterNameEn, 'en'),
        requesterWalletNumber: body?.requesterWalletNumber,
        mobile: body?.requesterMobileNumber,
        expiryDate: body?.expiryDateTime,
        requestDate: body?.requestDateTime,
        fees: body?.fees,
        xVerificationToken: httpHeader?.xVerificationToken,
      },
    };
  }
  validateAccountForMoneyRequestThroughQRReq(
    req: validateAccountForMoneyRequestThroughQRReqType
  ) {
    return {
      walletNumber: req?.walletNumber,
    };
  }
  validateAccountForMoneyRequestThroughQRRes(res: *) {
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

    const getName = (data, lang) => {
      if (lang === 'en') {
        return `${data?.firstNameEn} ${data?.familyNameEn}`;
      }
      return `${data?.firstNameAr} ${data?.familyNameAr}`;
    };

    return {
      withError: false,
      body: {
        amount: body?.requestAmount,
        requesterName:
          i18n.language === 'ar'
            ? getName(body?.requesterNameAr, 'ar')
            : getName(body?.requesterNameEn, 'en'),
        requesterWalletNumber: body?.requesterWalletNumber,
        mobile: body?.requesterMobileNumber,
        expiryDate: body?.expiryDateTime,
        requestDate: body?.requestDateTime,
        fees: body?.fees,
        xVerificationToken: httpHeader?.xVerificationToken,
      },
    };
  }
  executeMoneyRequestByQRReq(req: executeMoneyRequestByQRReqType) {
    return {
      amount: {
        currency: req?.currency,
        value: req?.amountValue,
      },
      sourceWalletNumber: req?.sourceWalletNumber,
      targetWalletNumber: req?.targetWalletNumber,
      transactionDescription: req?.transactionDescription,
      transactionPurpose: req?.transactionPurpose,
      transactionRequestType:
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
      expiryDateTime: req?.expiryDate,
    };
  }
  executeMoneyRequestByQRRes(res: *) {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
        requestId: header?.requestId,
      };
    }

    return {
      withError: false,
      body: body,
      requestId: header?.requestId,
    };
  }
}

export default MoneyRequestMapping;
