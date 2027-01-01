// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {GetConsumerDetailsResType} from './consumerMng.types';
import type {
  ConfirmCardTopUpReqType,
  ConfirmCardTopUpResType,
  ExecuteApplePayReqType,
  ExecuteApplePayResType,
  InitiateCardTopUpReqType,
  InitiateCardTopUpResType,
  LoyaltyPointTopupConfirmReqType,
  LoyaltyPointTopupConfirmResType,
  LoyaltyPointTopupInitiateReqType,
  ValidateCardTopUpReqType,
  ValidateCardTopUpResType,
  GetConsumerSavedCardReqType,
  GetConsumerSavedCardResType,
  CreateSavedCardReqType,
  CreateSavedCardResType,
  DeleteSavedCardReqType,
  DeleteSavedCardResType,
  UpdateSavedCardReqType,
  UpdateSavedCardResType,
  LoyaltyBalanceReqType,
  LoyaltyBalanceResType,
  LoyaltyPointTopupValidateResType,
  LoyaltyPointTopupValidateReqType,
  LoyaltyPointTopupInitiateResType,
  AutoTopupDetailsResType,
  sawaTransactionDetailsReqType,
  sawaTransactionDetailsResType,
  UpdateAutoTopupReqType,
} from './payments.types';

import moment from 'moment';
import {InitiateEnableMITResType} from './payments.types';
import {getUserWallets} from 'src/redux/redux.selectors';
import {RootReducer} from '../../App';

class PaymentsMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  initiateCardTopUpReq(req: InitiateCardTopUpReqType): any {
    //get expiry month & year from MM/YY format to be able to convert it to MM-YYYY format
    if (req.saveCardFlag === 'Y') {
      return {
        walletNumber: req.walletNum,
        consumerId: req.consumerId,
        transactionRequestType: req.txnRequestType,
        amount: {
          value: req.amt,
          currency: req.currency,
        },
        savedCardInfo: {
          cardId: req.savedCardInfo.cardId,
          cvv2: req.savedCardInfo.cvv2,
        },
        saveCardFlag: req.saveCardFlag,
        browserLanguage: req.browserLanguage,
        browserColorDepth: req.browserColorDepth,
        browserScreenHeight: req.browserScreenHeight,
        browserScreenWidth: req.browserScreenWidth,
        browserJavaEnabled: req.browserJavaEnabled,
        browserTZ: req.browserTZ,
        jsEnabled: req.jsEnabled,
      };
    }

    const [month, year] = req.expiryDate.split('/');
    return {
      walletNumber: req.walletNum,
      consumerId: req.consumerId,
      transactionRequestType: req.txnRequestType,
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      cardNetwork: req.cardNetwork,
      cardInfo: {
        cardNumber: req.cardNum,
        cardHolderName: req.cardHolderName,
        cvv2: req.cvv2,
        expiryDate: `${month}-20${year}`,
        cardSuffix: req.displayNumber,
        type: req.type,
        setPrimaryFlag: req.setPrimaryFlag ? 'Y' : 'N',
      },
      browserLanguage: req.browserLanguage,
      browserColorDepth: req.browserColorDepth,
      browserScreenHeight: req.browserScreenHeight,
      browserScreenWidth: req.browserScreenWidth,
      browserJavaEnabled: req.browserJavaEnabled,
      browserTZ: req.browserTZ,
      jsEnabled: req.jsEnabled,
    };
  }

  initiateCardTopUpRes(
    res: any
  ): {body: InitiateCardTopUpResType} & APIResponseType {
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
        txnRefNum: body.transactionReferenceId,
        paymentRefNum: body.paymentReferenceNumber,
        require3DSecurity: body.secure3DFlg === true,
        callBack3DSecurityURL: body.secure3DCallbackURL,
        amt: body.totalAmount.value,
        currency: body.totalAmount.currency,
        status: body.status,
      },
    };
  }

  validateCardTopUpReq(req: ValidateCardTopUpReqType): any {
    return {
      walletNumber: req.walletNum,
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      transactionRequestType: req.cardNetwork,
    };
  }

  validateCardTopUpRes(
    res: any
  ): {body: ValidateCardTopUpResType} & APIResponseType {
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
      body: body.fees.map((fees) => ({
        category: fees.category,
        feeAmt: {
          value: fees.feeAmount.value,
          currency: fees.feeAmount.currency,
        },
        percentage: fees.percentage,
        paymentType: fees.type,
        vatAmt: {
          value: fees.vatAmount.value,
          currency: fees.vatAmount.currency,
        },
      })),
    };
  }

  confirmCardTopUpReq(req: ConfirmCardTopUpReqType): any {
    return {
      transactionReferenceId: req.txnRefNum,
      paymentReferenceNumber: req.paymentRefNum,
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      walletNumber: req.walletNum,
    };
  }

  confirmCardTopUpRes(
    res: any
  ): {body: ConfirmCardTopUpResType} & APIResponseType {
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
        status: body.status,
      },
    };
  }

  executeApplePayReq(req: ExecuteApplePayReqType): any {
    let cardType;
    switch (req.cardType) {
      case 'PKPaymentMethodTypeUnknown':
        cardType = 'Unknown';
        break;
      case 'PKPaymentMethodTypeDebit':
        cardType = 'Debit';
        break;
      case 'PKPaymentMethodTypeCredit':
        cardType = 'Credit';
        break;
      case 'PKPaymentMethodTypePrepaid':
        cardType = 'Prepaid';
        break;
      case 'PKPaymentMethodTypeStore':
        cardType = 'Store';
        break;
      default:
        cardType = 'Unknown';
    }
    return {
      amount: {
        value: parseFloat(req.amt),
        currency: req.currency,
      },
      walletNumber: req.walletNum,
      transactionRequestType: req.transactionRequestType,
      applePayToken: req.applePayToken,
      paymentData: req.paymentData,
      cardSuffix: req.cardSuffix,
      cardType: cardType,
      cardNetwork: req.cardNetwork,
    };
  }

  executeApplePayRes(
    res: any
  ): {body: ExecuteApplePayResType} & APIResponseType {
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
        status: body.status,
        txnRefNum: body.transactionReferenceNumber,
      },
    };
  }

  loyaltyPointTopupValidateReq(req: LoyaltyPointTopupValidateReqType): any {
    return {
      walletNumber: req.walletNum,
      amount: {
        value: req.amount,
        currency: req.currency,
      },
      transactionRequestType: req.txnType,
      loyaltyPoints: req.loyaltyPoints,
    };
  }

  loyaltyPointTopupValidateRes(
    res: any
  ): {body: LoyaltyPointTopupValidateResType} & APIResponseType {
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
        amount: body.amount?.value || 0,
        currency: body.amount?.currency || 'SAR',
        loyaltyPoints: body?.loyaltyPoints || 0,
      },
    };
  }

  loyaltyPointTopupInitiateReq(req: LoyaltyPointTopupInitiateReqType): any {
    return {
      walletNumber: req.walletNum,
      transactionRequestType: req.txnType,
      loyaltyPoints: req.loyaltyPoints,
    };
  }

  loyaltyPointTopupInitiateRes(
    res: any
  ): {body: LoyaltyPointTopupInitiateResType} & APIResponseType {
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
      body: {
        txnRefNum: body.transactionReferenceId,
        mobile: body.mobileNumber,
        otpToken: body.otpToken,
        xVerificationToken: httpHeader.xVerificationToken,
      },
    };
  }

  getConsumerSavedCardReq(req: GetConsumerSavedCardReqType): any {
    return {
      consumerPartyId: req.consumerPartyId,
      consumerUserId: req.consumerUserId,
      savedCardId: req.savedCardId,
    };
  }

  // getConsumerSavedCardRes(
  //   res: any,
  // ): {body: GetConsumerSavedCardResType} & APIResponseType {
  //   const body = res.body;
  //   const header = res.header;
  //   const validate = this.validate(header);
  //
  //   if (validate !== null) {
  //     return {
  //       withError: true,
  //       errorCode: validate,
  //       body: null,
  //     };
  //   }
  //   return {
  //     withError: false,
  //     body: {
  //       txnRefNum: body.transactionReferenceId,
  //       mobile: body.mobileNumber,
  //       otpToken: body.otpToken,
  //       fees: body.fees.map((fees) => ({
  //         category: fees.category,
  //         feeAmt: {
  //           value: fees.feeAmount.value,
  //           currency: fees.feeAmount.currency,
  //         },
  //         percentage: fees.percentage,
  //         paymentType: fees.type,
  //         vatAmt: {
  //           value: fees.vatAmount.value,
  //           currency: fees.vatAmount.currency,
  //         },
  //       }))[0],
  //     },
  //   };
  // }

  loyaltyPointTopupConfirmReq(req: LoyaltyPointTopupConfirmReqType): any {
    return {
      walletNumber: req.walletNum,
      otpToken: req.otpToken,
      otpValue: req.otpValue,
      transactionReferenceId: req.txnRefNumb,
    };
  }

  loyaltyPointTopupConfirmRes(
    res: any
  ): {body: LoyaltyPointTopupConfirmResType} & APIResponseType {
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
        transactionStatus: body.transactionStatus,
      },
    };
  }

  // duplicated
  // getConsumerSavedCardReq(req: GetConsumerSavedCardReqType): any {
  //   return {
  //     consumerPartyId: req.consumerPartyId,
  //     consumerUserId: req.consumerUserId,
  //     savedCardId: req.savedCardId,
  //   };
  // }

  getConsumerSavedCardRes(
    res: any
  ): {body: GetConsumerSavedCardResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: [],
      };
    }

    return {
      withError: false,
      body: body || [],
    };
  }

  createSavedCardReq(req: CreateSavedCardReqType): any {
    return {
      type: req.type,
      cardAlias: req.cardAlias,
      isPrimary: req.isPrimary,
      cardNumber: req.cardNumber,
      expiryMonth: req.expiryMonth,
      expiryYear: req.expiryYear,
      cardHolderName: req.cardHolderName,
    };
  }

  createSavedCardRes(
    res: any
  ): {body: ExecuteApplePayResType} & APIResponseType {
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
        savedCardId: body.savedCardId,
      },
    };
  }

  updateSavedCardReq(req: UpdateSavedCardReqType): any {
    return {
      cardAlias: req.cardAlias,
      isPrimary: req.isPrimary,
      savedCardId: req.savedCardId,
      cardHolderName: req.cardHolderName,
    };
  }

  updateSavedCardRes(
    res: any
  ): {body: UpdateSavedCardResType} & APIResponseType {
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
        status: body.status,
        txnRefNum: body.transactionReferenceNumber,
      },
    };
  }

  deleteSavedCardReq(req: DeleteSavedCardReqType): any {
    return {
      consumerId: req.consumerId,
    };
  }

  deleteSavedCardRes(
    res: any
  ): {body: DeleteSavedCardResType} & APIResponseType {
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
      body: {},
    };
  }

  getLoyaltyBalanceReq(req: LoyaltyBalanceReqType) {
    const wallets = getUserWallets(RootReducer.getState());
    return {
      includeConfigurations: true,
      walletNumber: wallets[0].id,
      transactionRequestType: 'CIN_LOYALTY',
      ...(req || {}),
    };
  }

  getLoyaltyBalanceRes(
    res: LoyaltyBalanceResType
  ): {body: LoyaltyBalanceResType} & APIResponseType {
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

  getSawaTransactionDetailsReq(req: sawaTransactionDetailsReqType) {
    return req;
  }

  getSawaTransactionDetailsRes(
    res: sawaTransactionDetailsResType
  ): {body: sawaTransactionDetailsResType} & APIResponseType {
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
        rechargeStatus: body.rechargeStatus,
        statusSawa: body.status,
        MCC: body.transaction.MCC,
        acquirerCountry: body.transaction.acquirerCountry,
        acquirerFinancialEntity: body.transaction.acquirerFinancialEntity,
        amount: {
          currency: body.transaction.amount.currency,
          value: body.transaction.amount.value,
        },
        billNumber: body.transaction.billNumber,
        billerId: body.transaction.billerId,
        cardAcceptorLocation: body.transaction.cardAcceptorLocation,
        cardMerchantName: body.transaction.cardMerchantName,
        cardSuffix: body.transaction,
        cashbackDetails: {
          cashbackAmount: {
            currency: body.transaction.cashbackDetails.cashbackAmount.currency,
            value: body.transaction.cashbackDetails.cashbackAmount.value,
          },
          cashbackPercentage:
            body.transaction.cashbackDetails.cashbackPercentage,
        },
        counterpartBeneficiaryId: body.transaction.counterpartBeneficiaryId,
        counterpartIBAN: body.transaction.counterpartIBAN,
        counterpartMobileNumber: body.transaction.counterpartMobileNumber,
        counterpartPartyImage: body.transaction.counterpartPartyImage,
        counterpartPartyNameAr: body.transaction.counterpartPartyNameAr,
        counterpartPartyNameEn: body.transaction.counterpartPartyNameEn,
        targetBenificiaryMobileNumber:
          body.transaction.targetBenificiaryMobileNumber,
        externalTransactionId: body.transaction.externalTransactionId,
        feeAmount: {
          currency: body.transaction.feeAmount.currency,
          value: body.transaction.feeAmount.value,
        },
        isValidForDispute: body.transaction.isValidForDispute,
        maskedPAN: body.transaction.maskedPAN,
        originalAmount: {
          currency: body.transaction.originalAmount.currency,
          value: body.transaction.originalAmount.value,
        },
        originalLocalAmount: {
          currency: body.transaction.originalLocalAmount.currency,
          value: body.transaction.originalLocalAmount.value,
        },
        parentTransactionReferenceNumber:
          body.transaction.parentTransactionReferenceNumber,
        remitterName: body.transaction.remitterName,
        status: body.transaction.status,
        tokenRequesterId: body.transaction.externalTransactionId,
        transactionDateAndTime: moment(body.transaction.transactionDateAndTime),
        transactionDescription: body.transaction.transactionDescription,
        transactionReferenceId: body.transaction.transactionReferenceId,
        transactionRequestType: body.transaction.transactionRequestType,
        transactionType: body.transaction.transactionType,
        vatAmount: {
          currency: body.transaction.vatAmount.currency,
          value: body.transaction.vatAmount.value,
        },
        vpan: body.transaction.vpan,
      },
    };
  }

  UpdateTopupReminderRes(res: any) {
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

  UpdateTopupReminderReq(req): * {
    return {
      isNotificationEnabled: req.isNotificationEnabled,
      userMinimumBalance: req.userMinimumBalance,
      walletNumber: req.walletNumber,
    };
  }

  GetTopupReminderNotificationRes(res: any) {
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

  GetTopupReminderNotificationReq(req): * {
    return {
      walletNumber: req.walletNumber,
    };
  }

  GetAutoTopupDetailsRes(
    res: {body: AutoTopupDetailsResType} & APIResponseType
  ): Promise<{body: AutoTopupDetailsResType} & APIResponseType> {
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

  InitiateEnableMITRes(
    res: {body: any} & APIResponseType
  ): Promise<{body: any} & APIResponseType> {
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

  ConfirmEnableMITRes(
    res: {body: any} & APIResponseType
  ): Promise<{body: any} & APIResponseType> {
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

  CancelAutoTopupRes(
    res: {body: any} & APIResponseType
  ): Promise<{body: any} & APIResponseType> {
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

  UpdateAutoTopupRes(
    res: {body: UpdateAutoTopupReqType} & APIResponseType
  ): Promise<{body: UpdateAutoTopupReqType} & APIResponseType> {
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
}

export default PaymentsMapping;
