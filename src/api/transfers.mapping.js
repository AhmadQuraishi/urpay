// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  CardTransactionDetailsReqType,
  GetWalletCashbackMonthlyReqType,
  GetWalletCashbackMonthlyResType,
  GetWalletCashbackSummaryReqType,
  GetWalletCashbackSummaryResType,
  IGetActiveCampaignDetailsRes,
  IGetIVRCallStatusReq,
  IGetIVRCallStatusRes,
  IReferralCodeGenerateReq,
  IReferralCodeGenerateRes,
  MoneyGiftReqType,
  PurposeOfTransferReqType,
  PurposeOfTransferResType,
  PurposeOfTransferListReqType,
  referralGiftsHistoryReqType,
  referralGiftsHistoryResType,
  TransactionDetailsReqType,
  TransactionHistoryEnrichedReqType,
  TransactionHistoryEnrichedResType,
  TransactionHistoryReqType,
  TransactionHistoryResType,
  WalletToBankExecuteReqType,
  WalletToBankExecuteResType,
  WalletToBankValidateReqType,
  WalletToBankValidateResType,
  IpsWalletToBankExecuteReqType,
  IpsWalletToBankExecuteResType,
  WalletToMerchantExecutionReqType,
  WalletToMerchantExecutionResType,
  WalletToMerchantValidationReqType,
  WalletToMerchantValidationResType,
  WalletToMobileExecutionReqType,
  WalletToMobileExecutionResType,
  WalletToMobileValidationReqType,
  WalletToMobileValidationResType,
  WalletToWalletExecutionReqType,
  WalletToWalletExecutionResType,
  WalletToWalletValidationReqType,
  WalletToWalletValidationResType,
} from './transfers.types';
import {IGetActiveCampaignDetailsReq} from './transfers.types';
import moment from 'moment';
import _ from 'lodash';
import {Util} from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';
import {I18nManager} from 'react-native';

class TransfersMapping {
  validate: (res: APIResponseStructureType) => any;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  walletToWalletValidationReq(req: WalletToWalletValidationReqType): any {
    return {
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      consumerId: req.consumerId,
      transactionRequestType: req.paymentType,
      sourceWalletNumber: req.sourceWalletNum,
      targetWalletNumber: req.targetWalletNum,
    };
  }

  walletToWalletValidationRes(
    res: any
  ): {body: WalletToWalletValidationResType} & APIResponseType {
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

  //todo check with BE why we are getting array of fees, what is the scenario
  walletToWalletExecutionReq(req: WalletToWalletExecutionReqType): any {
    return {
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      transactionDescription: req.paymentDescription,
      transactionPurpose: req.paymentPurposeCode,
      transactionRequestType: req.paymentType,
      sourceWalletNumber: req.sourceWalletNum,
      targetWalletNumber: req.targetWalletNum,
    };
  }

  walletToWalletExecutionRes(
    res: any
  ): {body: WalletToWalletExecutionResType} & APIResponseType {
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
        newBalance: {
          currency: body.newBalance.currency,
          value: body.newBalance.value,
        },
        transactionId: body.transactionReferenceId,
      },
    };
  }

  walletToMerchantValidationReq(req: WalletToMerchantValidationReqType): any {
    return {
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      consumerId: req.consumerId,
      transactionRequestType: req.paymentType,
      sourceWalletNumber: req.sourceWalletNum,
      targetTerminalId: req.targetTerminalId,
      qrType: req.qrType,
    };
  }

  walletToMerchantValidationRes(
    res: any
  ): {body: WalletToMerchantValidationResType} & APIResponseType {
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
          value: body.fees.isVisible === true ? fees.feeAmount.value : 0,
          currency: fees.feeAmount.currency,
        },
        percentage: fees.percentage,
        paymentType: fees.type,
        vatAmt: {
          value: body.fees.isVisible === true ? fees.vatAmount.value : 0,
          currency: fees.vatAmount.currency,
        },
      })),
    };
  }

  //todo check with BE why we are getting array of fees, what is the scenario
  walletToMerchantExecutionReq(req: WalletToMerchantExecutionReqType): any {
    return {
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      transactionDescription: req.paymentDescription,
      transactionPurpose: req.paymentPurposeCode,
      transactionRequestType: req.paymentType,
      sourceWalletNumber: req.sourceWalletNum,
      targetTerminalId: req.targetTerminalId,
    };
  }

  walletToMerchantExecutionRes(
    res: any
  ): {body: WalletToMerchantExecutionResType} & APIResponseType {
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
        newBalance: {
          currency: body.newBalance.currency,
          value: body.newBalance.value,
        },
        transactionId: body.transactionReferenceId,
      },
    };
  }

  walletToMobileValidationReq(req: WalletToMobileValidationReqType): any {
    return {
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      transactionRequestType: req.paymentType,
      sourceWalletNumber: req.sourceWalletNum,
      targetMobileNumber: req.targetMobileNum,
    };
  }

  walletToMobileValidationRes(
    res: any
  ): {body: WalletToMobileValidationResType} & APIResponseType {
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

  //todo check with BE why we are getting array of fees, what is the scenario
  walletToMobileExecutionReq(req: WalletToMobileExecutionReqType): any {
    return {
      amount: {
        value: req.amt,
        currency: req.currency,
      },
      transactionDescription: req.paymentDescription,
      transactionPurpose: req.paymentPurposeCode,
      transactionRequestType: req.paymentType,
      sourceWalletNumber: req.sourceWalletNum,
      targetMobileNumber: req.targetMobileNum,
    };
  }

  walletToMobileExecutionRes(
    res: any
  ): {body: WalletToMobileExecutionResType} & APIResponseType {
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
      body: {
        newBalance: {
          currency: body.newBalance.currency,
          value: body.newBalance.value,
        },
        transactionId: body.transactionReferenceId,
      },
      requestId: header?.requestId,
    };
  }

  transactionHistoryReq(req: TransactionHistoryReqType): any {
    const payload: any = {
      walletNum: req.walletNum,
      offset: req.offset,
      limit: req.limit,
      dateFrom: req.dateFrom,
      dateTo: req.dateTo,
      transactionType: req.sign,
      vpan: req.vpan,
      targetBenificiaryId: req.targetBenificiaryId,
      externalTransactionStatus: req.externalTransactionStatus,
      isInternationalTransactionsRequired:
        req.isInternationalTransactionsRequired,
      cardProduct: req.cardProduct,
      transactionCategory: req.transactionCategory,
    };

    const transactionRequestType = req.type || req.transactionRequestType;

    if (
      transactionRequestType == Util.Constants.SERVICE_PROVIDERS.GlobalWallet
    ) {
      payload.serviceType = Util.Constants.SERVICE_PROVIDERS.GlobalWallet; // Fake type only Global wallet to search for
    } else if (!!transactionRequestType) {
      payload.transactionRequestType = transactionRequestType; // We use it in all cases to search but not global wallet
      if (
        Util.Constants.INTERNATIONAL_WALLET_TRANSACTION_REQUEST_TYPES.includes(
          transactionRequestType
        )
      ) {
        payload.isServiceTypeExclusionEnabled = true; // This flag for exclude the global wallet from other transfer type for ex : transfast
      }
    }

    return payload;
  }

  transactionHistoryEnrichedReq(req: TransactionHistoryEnrichedReqType): any {
    return {
      dateFrom: req.dateFrom,
      dateTo: req.dateTo,
      isSplittable: req.isSplittable,
      limit: req.limit,
      offset: req.offset,
      transactionRequestType: req.transactionRequestType,
      transactionType: req.transactionType,
      vpan: req.vpan,
      walletNumber: req.walletNumber,
    };
  }

  transactionHistoryEnrichedRes(res: {
    body: TransactionHistoryEnrichedResType,
  }): any {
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
    var list;
    if (validate === 'E430063') {
      list = [];
    } else {
      list = body.transactions.map((item) => ({
        id: item.transactionReferenceId,
        amount: {
          currency: item.originalAmount.currency,
          value: item.originalAmount.value,
          valueWithVatAndFee: item.amount.value,
          valueWithVatAndFeeCurrency: item.amount.currency,
        },
        billNumber: item.billNumber,
        billerId: item.billerId,
        cardSuffix: item.cardSuffix,
        maskedPAN:
          item.maskedPAN !== null && item.maskedPAN !== undefined
            ? !I18nManager.isRTL //!languageUtil.isRTL()
              ? `****${item.maskedPAN.slice(-4)}`
              : `${item.maskedPAN.slice(-4)}****`
            : item.cardSuffix !== null && item.cardSuffix !== undefined
              ? !I18nManager.isRTL //!languageUtil.isRTL()
                ? `****${item.cardSuffix.slice(-4)}`
                : `${item.cardSuffix.slice(-4)}****`
              : null,
        counterpartIBAN: item.counterpartIBAN,
        counterpartMobileNumber: item.counterpartMobileNumber,
        counterpartPartyNameAr: item.counterpartPartyNameAr,
        counterpartPartyNameEn: item.counterpartPartyNameEn,
        feeAmount: {
          currency: item.feeAmount?.currency,
          value: item.feeAmount?.value,
        },
        parentTransactionReferenceNumber: item.parentTransactionReferenceNumber,
        transactionDateAndTime: moment(item.transactionDateAndTime),
        timeFormat: Util.Functions.FormatDateRelativeToToday(
          item.transactionDateAndTime
        ),
        transactionReferenceId: item.transactionReferenceId,
        transactionRequestType: item.transactionRequestType,
        transactionType: item.transactionType,
        merchantName: item.cardMerchantName || '---',
        MCC: item?.MCC,
        logo: item.counterpartPartyImage,
        status: item.status,
        cashbackDetails: {
          amt: item.cashbackDetails?.cashbackAmount || null,
          percentage: item.cashbackDetails?.cashbackPercentage || null,
        },
        vatAmount: {
          currency: item.vatAmount?.currency,
          value: item.vatAmount?.value,
        },
        remitterName: item.remitterName,
        counterpartBeneficiaryName: item.counterpartBeneficiaryName,
      }));
    }
    //group list by date only
    const groupedList = _.groupBy(list, function (o) {
      return o.transactionDateAndTime.locale('en').format('l');
    });
    //sort list by date
    // const myArray = Object.keys(groupedList).sort((a, b) => {
    //   const newA = moment(a);
    //   const newB = moment(b);
    //   return newB.unix() - newA.unix();
    // });
    //
    // //format date and return it as title
    // const finalList = myArray.map((element) => {
    //   const formattedDate = Util.Functions.FormatDateRelativeToToday(element);
    //   return {title: formattedDate, data: groupedList[element]};
    // });
    return {
      withError: false,
      body: {
        transactionsCount: body.transactionsCount,
        transactions: list,
      },
    };
  }

  transactionHistoryRes(res: {body: TransactionHistoryResType}): any {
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
    var list;
    if (validate === 'E430063') {
      list = [];
    } else {
      list = body.transactions.map((item) => ({
        id: item.transactionReferenceId,
        amount: {
          currency: item.originalAmount.currency,
          value: item.originalAmount.value,
          valueWithVatAndFee: item.amount.value,
          valueWithVatAndFeeCurrency: item.amount.currency,
        },
        billNumber: item.billNumber,
        billerId: item.billerId,
        cardSuffix: item.cardSuffix,
        maskedPAN:
          item.maskedPAN !== null && item.maskedPAN !== undefined
            ? !languageUtil.isRTL()
              ? `****${item.maskedPAN.slice(-4)}`
              : `${item.maskedPAN.slice(-4)}****`
            : item.cardSuffix !== null && item.cardSuffix !== undefined
              ? !languageUtil.isRTL()
                ? `****${item.cardSuffix.slice(-4)}`
                : `${item.cardSuffix.slice(-4)}****`
              : null,
        counterpartIBAN: item.counterpartIBAN,
        counterpartMobileNumber: item.counterpartMobileNumber,
        counterpartPartyNameAr: item.counterpartPartyNameAr,
        counterpartPartyNameEn: item.counterpartPartyNameEn,
        feeAmount: {
          currency: item.feeAmount.currency,
          value: item.feeAmount.value,
        },
        parentTransactionReferenceNumber: item.parentTransactionReferenceNumber,
        transactionDateAndTime: moment(item.transactionDateAndTime),
        timeFormat: Util.Functions.FormatDateRelativeToToday(
          item.transactionDateAndTime
        ),
        transactionReferenceId: item.transactionReferenceId,
        transactionRequestType:
          item?.serviceType == Util.Constants.SERVICE_PROVIDERS.GlobalWallet
            ? Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER
            : item.transactionRequestType,
        originalTransactionRequestType: item.transactionRequestType,
        transactionType: item.transactionType,
        merchantName: item.cardMerchantName || '---',
        MCC: item.MCC,
        logo: item.counterpartPartyImage,
        status: item.status,
        cashbackDetails: {
          amt: item.cashbackDetails?.cashbackAmount || null,
          percentage: item.cashbackDetails?.cashbackPercentage || null,
        },
        vatAmount: {
          currency: item.vatAmount.currency,
          value: item.vatAmount.value,
        },
        serviceType: item?.serviceType,
        remitterName: item.remitterName,
        counterpartBeneficiaryName: item.counterpartBeneficiaryName,
      }));
    }
    //group list by date only
    const groupedList = _.groupBy(list, function (o) {
      return o.transactionDateAndTime.locale('en').format('l');
    });
    //sort list by date
    // const myArray = Object.keys(groupedList).sort((a, b) => {
    //   const newA = moment(a);
    //   const newB = moment(b);
    //   return newB.unix() - newA.unix();
    // });
    //
    // //format date and return it as title
    // const finalList = myArray.map((element) => {
    //   const formattedDate = Util.Functions.FormatDateRelativeToToday(element);
    //   return {title: formattedDate, data: groupedList[element]};
    // });
    return {
      withError: false,
      body: {
        transactionsCount: body.transactionsCount,
        transactions: list,
      },
    };
  }

  moneyGiftReq(req: MoneyGiftReqType) {
    return {
      amount: {
        currency: req.currency,
        value: req.amount,
      },
      sourceWalletNumber: req.sourceWalletNumber,
      targetMobileNumber: req.targetMobileNumber,
      transactionRequestType: req.transactionRequestType,
    };
  }

  moneyGiftRes(res: *): * {
    const body = res.body?.transaction;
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
      body: {
        transactionReferenceId: res.body.transactionReferenceId,
      },
      requestId: header?.requestId,
    };
  }

  transactionDetailsReq(req: TransactionDetailsReqType): any {
    return {
      trxRefNum: req.trxRefNum,
    };
  }

  generatePdfReq(req: TransactionDetailsReqType): any {
    return {
      transactionRequestId: req.trxRefNum,
    };
  }

  generatePdfRes(res: any): any {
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

  transactionDetailsRes(res: any): any {
    const body = res.body?.transaction;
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
        amount: {
          value: body.originalAmount.value,
          currency: body.originalAmount.currency,
          valueWithVatAndFee: body.amount.value,
          valueWithVatAndFeeCurrency: body.amount.currency,
          originalLocalValue: body.originalLocalAmount.value,
          originalLocalCurrency: body.originalLocalAmount.currency,
        },
        billNumber: body.billNumber,
        billerId: body.billerId,
        billingAccount: body?.billingAccount,
        billerName: body?.billerName,
        beneficiaryId: body.counterpartBeneficiaryId,
        cardSuffix: body.cardSuffix,
        maskedPAN:
          body.maskedPAN !== null && body.maskedPAN !== undefined
            ? !languageUtil.isRTL()
              ? `****${body.maskedPAN.slice(-4)}`
              : `${body.maskedPAN.slice(-4)}****`
            : body.cardSuffix !== null && body.cardSuffix !== undefined
              ? `****${body.cardSuffix}`
              : null,
        markupAmount: {  
           value: body.markupAmount?.value,
           currency: body.markupAmount?.currency
        },
        counterpartIBAN: body.counterpartIBAN,
        counterpartMobileNumber: body.counterpartMobileNumber,
        counterpartPartyNameAr: body.counterpartPartyNameAr,
        counterpartPartyNameEn: body.counterpartPartyNameEn,
        targetBenificiaryMobileNumber: body.targetBenificiaryMobileNumber,
        feeAmount: {
          value: body.feeAmount.value,
          currency: body.feeAmount.currency,
        },
        originalAmount: {
          currency: body.originalAmount.currency,
          value: body.originalAmount.value,
        },
        parentTransactionReferenceNumber: body.parentTransactionReferenceNumber,
        transactionDateAndTime: moment(body.transactionDateAndTime),
        transactionReferenceId: body.transactionReferenceId,
        UTI: body?.UTI,
        claimId: body.claimId,
        externalTransactionId: body.externalTransactionId,
        originalTransactionRequestType: body.transactionRequestType,
        transactionRequestType:
          body?.serviceType == Util.Constants.SERVICE_PROVIDERS.GlobalWallet
            ? Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER
            : body.transactionRequestType,
        transactionType: body.transactionType,
        vatAmount: {
          value: body.vatAmount.value,
          currency: body.vatAmount.currency,
        },
        vpan: body.vpan,
        cardAcceptorLocation: body.cardAcceptorLocation,
        cardMerchantName: body.cardMerchantName,
        transactionDescription: body.transactionDescription || '---',
        remitterName: body?.remitterName,
        status: body?.status,
        counterpartBeneficiaryName: body.counterpartBeneficiaryName,
        isValidForDispute: body?.isValidForDispute,
        isSplittable: body?.isSplittable,
        externalTransactionStatus: body?.externalTransactionStatus,
        externalState: body?.externalState,
        deliveryOption: res.body?.deliveryOption,
      },
    };
  }

  transactionInternationalDetailsRes(res: any): any {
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

  cardTransactionDetailsReq(req: CardTransactionDetailsReqType): any {
    return {
      transactionReferenceNumber: req.transactionReferenceNumber,
      walletNumber: req.walletNumber,
    };
  }

  cardTransactionDetailsRes(res: any): any {
    const body = res.body?.transaction;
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
        MCC: body.MCC,
        amount: {
          value: body.originalAmount.value,
          currency: body.originalAmount.currency,
          valueWithVatAndFee: body.amount.value,
          valueWithVatAndFeeCurrency: body.amount.currency,
          originalLocalValue: body.originalLocalAmount.value,
          originalLocalCurrency: body.originalLocalAmount.currency,
        },
        billNumber: body.billNumber,
        billerId: body.billerId,
        cardSuffix: body.cardSuffix,
        maskedPAN:
          body.maskedPAN !== null && body.maskedPAN !== undefined
            ? !languageUtil.isRTL()
              ? `****${body.maskedPAN.slice(-4)}`
              : `${body.maskedPAN.slice(-4)}****`
            : body.cardSuffix !== null && body.cardSuffix !== undefined
              ? `****${body.cardSuffix}`
              : null,
        counterpartIBAN: body.counterpartIBAN,
        counterpartMobileNumber: body.counterpartMobileNumber,
        counterpartPartyNameAr: body.counterpartPartyNameAr,
        counterpartPartyNameEn: body.counterpartPartyNameEn,
        feeAmount: {
          value: body.feeAmount.value,
          currency: body.feeAmount.currency,
        },
        originalAmount: {
          currency: body.originalAmount.currency,
          value: body.originalAmount.value,
        },
        parentTransactionReferenceNumber: body.parentTransactionReferenceNumber,
        transactionDateAndTime: moment(body.transactionDateAndTime),
        transactionReferenceId: body.transactionReferenceId,
        isValidForDispute: body.isValidForDispute,
        claimId: body.claimId,
        externalTransactionId: body.externalTransactionId,
        transactionRequestType: body.transactionRequestType,
        transactionType: body.transactionType,
        vatAmount: {
          value: body.vatAmount.value,
          currency: body.vatAmount.currency,
        },
        vpan: body.vpan,
        cardAcceptorLocation: body.cardAcceptorLocation,
        cardMerchantName: body.cardMerchantName,
        transactionDescription: body.transactionDescription || '---',
        remitterName: body.remitterName,
      },
    };
  }

  walletToBankValidateReq(req: WalletToBankValidateReqType): any {
    return {
      amount: {
        value: req.amount,
        currency: req.currency,
      },
      sourceWalletNumber: req.sourceWalletNumber,
      transactionRequestType: req.transactionRequestType,
      sendAmountIncludingFees: req.sendAmountIncludingFees,
      beneficiaryId: req.beneficiaryId,
      isIPSTransfer: true,
      TransferNote: _.isEmpty(req.notes) ? undefined : req.notes,
    };
  }

  walletToBankValidateRes(
    res: any
  ): {body: WalletToBankValidateResType} & APIResponseType {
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
        mode: fees.mode,
        isVisible: fees.isVisible,
        vatAmt: {
          value: fees.vatAmount.value,
          currency: fees.vatAmount.currency,
        },
        totalAmountToCollect: body.totalAmountToCollect,
        isIPS: body.isIPS,
      })),
    };
  }

  walletToBankExecuteReq(req: WalletToBankExecuteReqType): any {
    return {
      amount: {
        currency: req.currency,
        value: req.amount,
      },
      beneficiaryId: req.beneficiaryId,
      sourceWalletNumber: req.sourceWalletNumber,
      transactionDescription: req.transactionDescription,
      transactionPurpose: req.transactionPurpose,
      transactionRequestType: req.transactionRequestType,
    };
  }

  walletToBankExecuteRes(
    res: any
  ): {body: WalletToBankExecuteResType} & APIResponseType {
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
        txnRef: body.transactionReferenceId,
        bankTxnId: body.bankTransactionId,
        transactionStatus: body.transactionStatus,
      },
    };
  }

  ipsLocalTransferExecuteReq(req: IpsWalletToBankExecuteReqType): any {
    return {
      amount: {
        currency: req.currency,
        value: req.amount,
      },
      sourceWalletNumber: req.sourceWalletNumber,
      beneficiaryId: req.beneficiaryId,
      transactionPurpose: req.transactionPurpose,
      transactionDescription: req.transactionDescription,
    };
  }

  ipsLocalTransferExecuteRes(
    res: any
  ): {body: IpsWalletToBankExecuteResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {withError: true, errorCode: validate, body: null};
    }

    return {
      withError: false,
      body: {
        txnRef: body.transactionReferenceId,
        newBalance: body.newBalance,
        transactionStatus: body.transactionStatus,
      },
    };
  }

  walletCashbackMonthlyReq(req: GetWalletCashbackMonthlyReqType): any {
    return {
      walletId: req.walletId,
    };
  }

  walletCashbackMonthlyRes(
    res: any
  ): {body: GetWalletCashbackMonthlyResType} & APIResponseType {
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
        monthlyCashback: body.monthlyCashback,
        totalCashbackAmount: body.totalCashbackAmount,
      },
    };
  }

  walletCashbackSummaryReq(req: GetWalletCashbackSummaryReqType): any {
    return {
      walletId: req.walletId,
    };
  }

  walletCashbackSummaryRes(
    res: any
  ): {body: GetWalletCashbackSummaryResType} & APIResponseType {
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
        totalCashbackAmount: body.totalCashbackAmount,
      },
    };
  }

  referralGiftsHistoryReq(
    req: referralGiftsHistoryReqType
  ): referralGiftsHistoryReqType {
    return {
      offset: req.offset,
      limit: req.limit,
      latestOnly: req.latestOnly,
      viewTierConfigurations: req.viewTierConfigurations,
    };
  }

  referralGiftsHistoryRes(res: referralGiftsHistoryResType) {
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

    let campaigns = body.campaigns.map((elm) => ({
      available: elm.available,
      campaignDescriptionAr: elm.campaignDescriptionAr,
      campaignDescriptionEn: elm.campaignDescriptionEn,
      campaignEndDate: elm.campaignEndDate,
      campaignId: elm.campaignId,
      campaignStartDate: elm.campaignStartDate,
      participated: elm.participated,
      refererGiftsAmount: elm.refererGiftsAmount,
      refererGiftsCount: elm.refererGiftsCount,
      campaignTierConfigurations: elm.campaignTierConfigurations,
      campaignType: elm.campaignType,
    }));

    return {
      withError: false,
      body: {
        campaigns: campaigns,
        count: body.count,
        totalParentOnlyGiftsAmount: body.totalParentOnlyGiftsAmount,
        totalParentOnlyGiftsCount: body.totalParentOnlyGiftsCount,
        totalRefererGiftsAmount: body.totalRefererGiftsAmount,
        totalRefererGiftsCount: body.totalRefererGiftsCount,
        totalRefererOnlyGiftsAmount: body.totalRefererOnlyGiftsAmount,
        totalRefererOnlyGiftsCount: body.totalRefererOnlyGiftsCount,
      },
    };
  }

  referralCodeGenerateReq(req: IReferralCodeGenerateReq) {
    return {
      purpose: req.purpose,
    };
  }

  referralCodeGenerateRes(res: IReferralCodeGenerateRes) {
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
      body: res.body,
    };
  }

  getActiveCampaignDetailsReq(req: IGetActiveCampaignDetailsReq) {
    return {
      transactionType: req.transactionType,
    };
  }

  getEligibleCashbackReq(transactionRequestType: string) {
    return {
      transactionRequestType,
    };
  }

  getEligibleCashbackRes(res: any) {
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
      body: res.body,
    };
  }

  getActiveCampaignDetailsRes(res: IGetActiveCampaignDetailsRes) {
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
      body: res.body,
    };
  }
  getIVRStatusReq(req: IGetIVRCallStatusReq) {
    return {
      requestId: req.requestId,
      bulkId: req.bulkId,
    };
  }

  getIVRStatusRes(res: IGetIVRCallStatusRes) {
    return {
      statusCode: res.body?.statusCode,
      transactionReferenceId: res.body?.transactionReferenceId,
    };
  }

  getPurposeOfTransferReq(req: PurposeOfTransferReqType): any {
    return {
      beneficiaryId: req.beneficiaryId,
    };
  }

  getPurposeOfTransferRes(res: PurposeOfTransferResType): any {
    return {
      purposeOfTransfer: res.body?.purposeOfTransfer,
    };
  }

  getPurposeOfTransferListReq(req: PurposeOfTransferListReqType): any {
    return {
      country: req.country,
      currency: req.currency,
      deliveryOption: req.deliveryOption,
      mtoType: req.mtoType,
    };
  }

  getPurposeOfTransferListRes(res: any) {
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
      body: (res.body?.mccdPurposeOfTransferList ?? []).map((x) => ({
        value: x?.code,
        displayOrder: x?.displayOrder,
      })),
    };
  }
}

export default TransfersMapping;
