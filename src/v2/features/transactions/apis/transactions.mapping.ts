import {APIResponseStructureType, APIResponseType} from 'urpay/types';
import {I18nManager} from 'react-native';
import moment from 'moment';
import {Util} from 'urpay/utils/index';
import api from 'urpay/api';
import _, {identity, pickBy} from 'lodash';
import {GetTransactionListData} from 'urpay/utils/FUNC/TransactionListData';
import {
  TransactionHistoryRequest,
  TransactionHistoryEnrichedRequest,
  TransactionDetailsRequest,
  CardTransactionDetailsRequest,
  CardsListInquiryRequest,
  CheckTransactionSplitShareRequest,
  MoneyGramDetailsRequest,
  MTOAdditionalInfoRequest,
  MoneyGramAdditionalInfoRequest,
  MusanedTransactionDetailsRequest,
  BaseResponse,
  TransactionHistoryResponse,
  TransactionDetailsResponse,
  CardsListInquiryResponse,
  CheckTransactionSplitShareResponse,
  MoneyGramDetailsResponse,
  InternationalTransactionDetails,
  MTOAdditionalInfoResponse,
  MoneyGramAdditionalInfoResponse,
  MusanedTransactionDetailsResponse,
  EnrichedTransaction,
  CashbackDetails,
  CounterpartyInfo,
  CardInfo,
  BillInfo,
  AdditionalDetails,
  CardListItem,
  AccountDetails,
  CellViewRenderData,
  GenerateAccountStatementRequestReqType,
  GenerateAccountStatementRequestResType,
  GetStatusReqType,
  GetStatusResType,
  Amount,
} from './transactions.types';
import i18n from 'src/i18next/i18n';

class TransactionsMapping {
  validate: (res: APIResponseStructureType) => any;

  constructor(validateFun: (res: APIResponseStructureType) => any) {
    this.validate = validateFun;
  }

  transactionHistoryReq(req: TransactionHistoryRequest): any {
    const params: any = {
      walletNum: req.walletNum,
      offset: req.offset,
      limit: req.limit,
    };

    // Add optional parameters only if they exist
    if (req.dateFrom) {
      params.dateFrom = req.dateFrom;
    }
    if (req.dateTo) {
      params.dateTo = req.dateTo;
    }
    // TransactionHistoryRequest uses amountFrom/amountTo (not minAmount/maxAmount)
    if (req.amountFrom !== undefined) {
      params.amountFrom = req.amountFrom;
    }
    if (req.amountTo !== undefined) {
      params.amountTo = req.amountTo;
    }
    if (req.transactionCategory) {
      params.transactionCategory = req.transactionCategory;
    }
    if (req.cardProduct) {
      params.cardProduct = req.cardProduct;
    }
    if (req.transactionRequestType) {
      params.transactionRequestType = req.transactionRequestType;
    }
    if (req.vpan) {
      params.vpan = req.vpan;
    }
    if (req.targetBenificiaryId) {
      params.targetBenificiaryId = req.targetBenificiaryId;
    }
    if (req.externalTransactionStatus) {
      params.externalTransactionStatus = req.externalTransactionStatus;
    }
    if (req.isInternationalTransactionsRequired !== undefined) {
      params.isInternationalTransactionsRequired =
        req.isInternationalTransactionsRequired;
    }
    if (req.billerId) {
      params.billerId = req.billerId;
    }
    if (req.billingAccount) {
      params.billingAccount = req.billingAccount;
    }
    if (req.billNumber) {
      params.billNumber = req.billNumber;
    }
    if (req.counterpartMobileNumber) {
      params.counterpartMobileNumber = req.counterpartMobileNumber;
    }
    if (req.counterpartPartyId) {
      params.counterpartPartyId = req.counterpartPartyId;
    }
    if (req.transactionType) {
      params.transactionType = req.transactionType;
    }

    return params;
  }

  transactionHistoryEnrichedReq(req: TransactionHistoryEnrichedRequest): any {
    return {
      dateFrom: req.dateFrom,
      dateTo: req.dateTo,
      isSplittable: req.isSplittable,
      limit: req.limit,
      offset: req.offset,
      // transactionRequestType: req.transactionRequestType,
      // transactionType: req.transactionType,
      // vpan: req.vpan,
      walletNumber: req.walletNumber,
    };
  }

  transactionDetailsReq(req: TransactionDetailsRequest): any {
    return {
      trxRefNum: req.trxRefNum,
    };
  }

  cardTransactionDetailsReq(req: CardTransactionDetailsRequest): any {
    return {
      transactionReferenceNumber: req.transactionReferenceNumber,
      walletNumber: req.walletNumber,
    };
  }

  // Helper Methods
  private createExtendedAmount(item: any): Amount {
    return {
      currency: item.originalAmount.currency,
      value: item.originalAmount.value,
      valueWithVatAndFee: item.amount.value,
      valueWithVatAndFeeCurrency: item.amount.currency,
      originalLocalValue: item.originalLocalAmount?.value,
      originalLocalCurrency: item.originalLocalAmount?.currency,
    };
  }

  private createCashbackDetails(item: any): CashbackDetails {
    return {
      cashbackAmount: item.cashbackDetails?.cashbackAmount || {
        value: 0,
        currency: '',
      },
      cashbackPercentage: item.cashbackDetails?.cashbackPercentage || 0,
    };
  }

  private createCounterpartyInfo(item: any): CounterpartyInfo {
    return {
      counterpartMobileNumber: item.counterpartMobileNumber,
      counterpartPartyNameAr: item.counterpartPartyNameAr,
      counterpartPartyNameEn: item.counterpartPartyNameEn,
      counterpartPartyImage: item.counterpartPartyImage,
      counterpartBeneficiaryId: item.counterpartBeneficiaryId,
      counterpartBeneficiaryName: item.counterpartBeneficiaryName,
      counterpartIBAN: item.counterpartIBAN,
      targetBenificiaryMobileNumber: item.targetBenificiaryMobileNumber,
      remitterName: item.remitterName,
    };
  }

  private createCardInfo(item: any): CardInfo {
    const isRTL = I18nManager.isRTL;
    const maskedPAN = item.maskedPAN
      ? isRTL
        ? `${item.maskedPAN.slice(-4)}****`
        : `****${item.maskedPAN.slice(-4)}`
      : item.cardSuffix
        ? isRTL
          ? `${item.cardSuffix.slice(-4)}****`
          : `****${item.cardSuffix.slice(-4)}`
        : undefined;

    return {
      cardSuffix: item.cardSuffix,
      maskedPAN,
      vpan: item.vpan,
      MCC: item.MCC,
      cardMerchantName: item.cardMerchantName,
      merchantName: item.cardMerchantName || '---',
      cardAcceptorLocation: item.cardAcceptorLocation,
      tokenRequesterId: item.tokenRequesterId,
      acquirerCountry: item.acquirerCountry,
      acquirerFinancialEntity: item.acquirerFinancialEntity,
    };
  }

  private createBillInfo(item: any): BillInfo {
    return {
      billNumber: item.billNumber,
      billerId: item.billerId,
      billerName: item.billerName,
      billingAccount: item.billingAccount,
    };
  }

  private createAdditionalDetails(item: any): AdditionalDetails {
    return {
      cashbackDetails: item.cashbackDetails
        ? this.createCashbackDetails(item)
        : undefined,
      originalLocalAmount: item.originalLocalAmount,
      tagPage: item.tagPage,
      isSplittable: item.isSplittable,
      isValidForDispute: item.isValidForDispute,
      claimId: item.claimId,
      transactionDescription: item.transactionDescription,
      externalTransactionStatus: item.externalTransactionStatus,
      externalState: item.externalState,
      deliveryOption: item.deliveryOption,
    };
  }

  private transformTransactionItem(item: any): EnrichedTransaction {
    return {
      transactionReferenceId: item.transactionReferenceId,
      UTI: item?.UTI,
      transactionRequestType: item.transactionRequestType,
      amount: this.createExtendedAmount(item),
      originalAmount: {
        currency: item.originalAmount.currency,
        value: item.originalAmount.value,
      },
      transactionType: item.transactionType,
      transactionDateAndTime: moment(item.transactionDateAndTime).format(),
      status: item.status,
      feeAmount: item.feeAmount,
      vatAmount: item.vatAmount,
      externalTransactionId: item.externalTransactionId,
      parentTransactionReferenceNumber: item.parentTransactionReferenceNumber,
      serviceType: item?.serviceType || '',

      // Extended interfaces
      ...this.createCounterpartyInfo(item),
      ...this.createCardInfo(item),
      ...this.createBillInfo(item),
      ...this.createAdditionalDetails(item),
    };
  }

  // Response Mappers
  transactionHistoryEnrichedRes(
    res: any
  ): BaseResponse<TransactionHistoryResponse> {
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

    const transactions =
      validate === 'E430063'
        ? []
        : body.transactions.map((item: any) =>
            this.transformTransactionItem(item)
          );

    return {
      withError: false,
      body: {
        transactionsCount: body.transactionsCount,
        transactions,
      },
    };
  }

  transactionHistoryRes(res: any): BaseResponse<TransactionHistoryResponse> {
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

    const transactions =
      validate === 'E430063'
        ? []
        : body.transactions.map((item: any) =>
            this.transformTransactionItem(item)
          );

    return {
      withError: false,
      body: {
        transactionsCount: body.transactionsCount,
        transactions,
      },
    };
  }

  transactionDetailsRes(res: any): BaseResponse<TransactionDetailsResponse> {
    const body = res.body?.transaction;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null || !body) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const transaction = this.transformTransactionItem(body);

    return {
      withError: false,
      body: {
        transaction,
        additionalDetails: {
          deliveryOption: res.body?.deliveryOption,
        },
      },
    };
  }

  transactionInternationalDetailsRes(
    res: any
  ): BaseResponse<InternationalTransactionDetails> {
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

  cardTransactionDetailsRes(
    res: any
  ): BaseResponse<TransactionDetailsResponse> {
    const body = res.body?.transaction;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null || !body) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const transaction = this.transformTransactionItem(body);

    return {
      withError: false,
      body: {
        transaction,
      },
    };
  }

  getCardsListInquiryReq(req: CardsListInquiryRequest): any {
    return {
      ConsumerId: req.consumerId,
    };
  }

  getCardsListInquiryRes(res: any): BaseResponse<CardsListInquiryResponse> {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body:
          validate === api.CONSTANTS.ERRORS.NO_CARDS
            ? {cardDetailsList: [], accountDetailsList: []}
            : null,
      };
    }

    const cardDetailsList: CardListItem[] =
      body?.CardDetailsList?.map((x: any) => ({
        cardDetails: {
          responseCardIdentifier: {
            pan: x.CardDetails.ResponseCardIdentifier.Pan,
            maskedPan:
              '**' + x.CardDetails.ResponseCardIdentifier.MaskedPan.slice(-4),
            vPan: x.CardDetails.ResponseCardIdentifier.VPan,
            seqno: x.CardDetails.ResponseCardIdentifier.Seqno,
          },
          expiryDate: x.CardDetails.ExpiryDate,
          effectiveDate: x.CardDetails.EffectiveDate,
          cardStatus: x.CardDetails.CardStatus,
          embossingName: x.CardDetails.EmbossingName,
          firstName: x.CardDetails.FirstName,
          lastName: x.CardDetails.LastName,
          fullName: x.CardDetails.FirstName + ' ' + x.CardDetails.LastName,
          activationDate: x.CardDetails.ActivationDate,
          lastActivity: x.CardDetails.LastActivity,
          pinStatus: x.CardDetails.PinStatus,
        },
        cardProduct: {
          productCode: x.CardProduct.ProductCode,
        },
        accountDetailsList: x.LinkedAccountsList.map((elm: any) => {
          const account = _.find(body.AccountDetailsList, (acc: any) => {
            return (
              acc.AccountDetails.AccountNumber ===
              elm.AccountIdentifier.AccountNumber
            );
          });
          return account
            ? {
                accountDetails: {
                  availableBalance: account.AccountDetails.AvailableBalance,
                  currency: {
                    currCode: account.AccountDetails.Currency.CurrCode,
                    alphaCode: account.AccountDetails.Currency.AlphaCode,
                  },
                },
              }
            : null;
        }).filter(Boolean),
      })) || [];

    const accountDetailsList: {accountDetails: AccountDetails}[] =
      body.AccountDetailsList.map((x: any) => ({
        accountDetails: {
          accountNumber: x.AccountDetails.AccountNumber,
          availableBalance: x.AccountDetails.AvailableBalance,
          currency: {
            currCode: x.AccountDetails.Currency.CurrCode,
            alphaCode: x.AccountDetails.Currency.AlphaCode,
          },
          accountStatus: x.AccountDetails.AccountStatus,
          creditLimit: x.AccountDetails.CreditLimit,
        },
      }));

    return {
      withError: false,
      body: {
        cardsListToken: httpHeader.cardsToken,
        cardDetailsList,
        accountDetailsList,
      },
    };
  }

  checkTransactionSplitShareReq(req: CheckTransactionSplitShareRequest): any {
    return {
      transactionId: req.transactionId,
      transactionRequestType: req.transactionRequestType,
    };
  }

  checkTransactionSplitShareRes(res: any): CheckTransactionSplitShareResponse {
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        showSplit: false,
        alreadySplitted: false,
      };
    }

    return res;
  }

  getMoneyGramDetailsReq(req: MoneyGramDetailsRequest): any {
    return {
      txnRefNum: req.transactionReferenceNumber,
      walletNum: req.walletNumber,
    };
  }

  getMoneyGramDetailsRes(res: any): MoneyGramDetailsResponse {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {};
    }

    return {...body};
  }

  getInternationalDetailReq(req: TransactionDetailsRequest): any {
    return {
      trxRefNum: req.trxRefNum,
      walletNumber: req.walletNumber,
    };
  }

  getInternationalDetailRes(res: any): InternationalTransactionDetails {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {};
    }

    return body;
  }

  getMTOAdditionalInfoReq(req: MTOAdditionalInfoRequest): any {
    return {
      txnId: req.transactionId,
      mto: req.mto,
      beneficiaryId: req.beneficiaryId,
    };
  }

  getMTOAdditionalInfoRes(res: any): MTOAdditionalInfoResponse {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {};
    }

    return {...body};
  }

  moneyGramAdditionalInfoReq(req: MoneyGramAdditionalInfoRequest): any {
    return {
      externalTransactionId: req.externalTransactionId,
    };
  }

  moneyGramAdditionalInfoRes(res: any): MoneyGramAdditionalInfoResponse {
    return res;
  }

  musanedTransactionDetailsReq(req: MusanedTransactionDetailsRequest): any {
    return {
      externalTransactionId: req.externalTransactionId,
    };
  }

  musanedTransactionDetailsRes(res: any): MusanedTransactionDetailsResponse {
    return res;
  }

  transactionDetailsEnrichedMapping(data: any): any {
    const {
      transaction,
      internationalDetails,
      splitInfo,
      musanedResponse,
      moneyGramInfo,
      transFastAdditionalInfo,
      wuAdditionalInfo,
      riaInfo,
      showSurvey,
    } = data;

    const transactionRequestType = transaction.transactionRequestType;

    const transactionTransformed = GetTransactionListData(transaction, {
      GetTxnType: Util.Functions.GetTxnType,
      GetNameBgColor: Util.Functions.GetNameBgColor,
      MoneyFormat: Util.Functions.MoneyFormat,
      MccIcons: Util.Functions.MccIcons,
    }) as CellViewRenderData;

    const mappingData = {
      ...transaction,
      transactionRequestType,
      checkSplit: splitInfo,
      musanedResponse: musanedResponse,
      moneyGramInfo: moneyGramInfo,
      transFastInfo: transFastAdditionalInfo,
      wuAdditionalInfo: wuAdditionalInfo,
      riaInfo: riaInfo,
      showSurvey: showSurvey,
    };

    if (internationalDetails) {
      mappingData.internationalTransResponse = internationalDetails;
    }

    const baseMappedData =
      Util.Functions.GetTransactionDetailsData(mappingData);

    return {
      ...baseMappedData,
      transaction,
      transactionTransformed,
    };
  }

  generateAccountStatementRequestReq(
    req: GenerateAccountStatementRequestReqType
  ) {
    return {
      fromDate: req.fromDate,
      toDate: req.toDate,
    };
  }

  generateAccountStatementRequestRes(
    res: any
  ): {body: GenerateAccountStatementRequestResType | null} & APIResponseType {
    const body = res?.body || {};
    const header = res?.header || {};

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
        asynchronusReportFlag: body.asynchronusReportFlag,
        requestId: body.requestId,
        requestStatus: body.requestStatus,
        statementFile: body.statementFile,
      },
    };
  }

  getStatusReq(req: GetStatusReqType) {
    const params = pickBy(req, identity);
    return new URLSearchParams(params).toString();
  }

  getStatusRes(res: any): {body: GetStatusResType | null} & APIResponseType {
    const body = res.body;
    const validate = null;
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

  getAgentIdRes(res: any): {body: any} & APIResponseType {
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
        defaultAgentId: body.receiveAgentId,
        agents: body.receiveAgents?.map((v) => ({
          label: i18n.language === 'ar' ? v.nameAr : v.nameEn,
          value: v.receiveAgentId,
        })),
      },
    };
  }
}

export default TransactionsMapping;
