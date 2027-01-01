import {
  APIHeaderType,
  APIResponseStructureType,
  CallAPITypes,
  ReactQueryOptionsTypes,
} from 'urpay/types';
import TransactionsMapping from './transactions.mapping';
import {Util} from 'urpay/utils/index';
import {CardUtils} from 'src/v2/features/cards/util';
import {APIConstantsInterface} from 'src/api/_constants.types';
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
  GenerateAccountStatementRequestReqType,
  GenerateAccountStatementResponse,
  GetAgentNameRequest,
  GetAgentNameResponse,
  GetStatusReqType,
  GetStatusResType,
} from './transactions.types';

const DEFAULT_QUERY_OPTIONS: ReactQueryOptionsTypes = {
  refetchOnWindowFocus: false,
  refetchOnMount: false,
  refetchOnReconnect: false,
  retry: false,
  staleTime: 0,
};

class Transactions extends TransactionsMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: (res: APIResponseStructureType) => any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async transactionHistory(
    req: TransactionHistoryRequest
  ): Promise<BaseResponse<TransactionHistoryResponse>> {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNum}/transactions`;
    const requestData = this.transactionHistoryReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.transactionHistoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async transactionHistoryEnriched(
    req: TransactionHistoryEnrichedRequest
  ): Promise<BaseResponse<TransactionHistoryResponse>> {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNumber}/transactions/enriched`;
    const requestData = this.transactionHistoryEnrichedReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.transactionHistoryEnrichedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async transactionDetails(
    req: TransactionDetailsRequest,
    enriched?: boolean
  ): Promise<BaseResponse<TransactionDetailsResponse>> {
    let FUNCTION_URL = `v2/consumers/wallets/${req.walletNumber}/transactions/${req.trxRefNum}`;
    if (enriched) {
      FUNCTION_URL = `${FUNCTION_URL}/enriched`;
    }
    const requestData = this.transactionDetailsReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        enriched ? {} : requestData,
        {},
        enriched ? true : false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.transactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async transactionDetailsInternational(
    req: TransactionDetailsRequest
  ): Promise<BaseResponse<InternationalTransactionDetails>> {
    const FUNCTION_URL = `v1/International/wallets/${req.walletNumber}/International/transactions/${req.trxRefNum}`;
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        {},
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.transactionInternationalDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardTransactionDetails(
    req: CardTransactionDetailsRequest
  ): Promise<BaseResponse<TransactionDetailsResponse>> {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNumber}/cards/transactions/${req.transactionReferenceNumber}`;
    const requestData = this.cardTransactionDetailsReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TOP_UP},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.cardTransactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardsListInquiry(
    req: CardsListInquiryRequest
  ): Promise<BaseResponse<CardsListInquiryResponse>> {
    const FUNCTION_URL = 'v1/cards/list';
    const requestData = this.getCardsListInquiryReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TOP_UP},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      const result = this.getCardsListInquiryRes(response);
      const cards = result?.body?.cardDetailsList || [];

      // Save cards and prefetch images
      Util.Extension.SaveCards(cards);
      CardUtils.Functions.PrefetchImages(
        ['cardUrl'],
        cards.map((card) => card?.cardProduct?.productCode)
      );

      return Promise.resolve(result);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async checkTransactionSplitShare(
    req: CheckTransactionSplitShareRequest
  ): Promise<CheckTransactionSplitShareResponse> {
    const FUNCTION_URL = 'v1/splitwise/check-transaction-split-share';
    const requestData = this.checkTransactionSplitShareReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.checkTransactionSplitShareRes(response));
    } catch (e) {
      return Promise.resolve({showSplit: false, alreadySplitted: false});
    }
  }

  async getMoneyGramDetails(
    req: MoneyGramDetailsRequest
  ): Promise<MoneyGramDetailsResponse> {
    const FUNCTION_URL = 'v1/moneygram/transaction-details';
    const requestData = this.getMoneyGramDetailsReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.getMoneyGramDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getInternationalDetail(
    req: TransactionDetailsRequest
  ): Promise<InternationalTransactionDetails> {
    const FUNCTION_URL = `v1/International/wallets/${req.walletNumber}/International/transactions/${req.trxRefNum}`;
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        {},
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.getInternationalDetailRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMTOAdditionalInfo(
    req: MTOAdditionalInfoRequest
  ): Promise<MTOAdditionalInfoResponse> {
    const FUNCTION_URL = `v1/mto/${req.mto}/additional-info`;
    const requestData = this.getMTOAdditionalInfoReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.getMTOAdditionalInfoRes(response));
    } catch (e) {
      return Promise.resolve({});
    }
  }

  async moneyGramAdditionalInfo(
    req: MoneyGramAdditionalInfoRequest
  ): Promise<MoneyGramAdditionalInfoResponse> {
    const FUNCTION_URL = 'v1/moneygram/additional-info';
    const requestData = this.moneyGramAdditionalInfoReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.TRANSFERS},
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.moneyGramAdditionalInfoRes(response));
    } catch (e) {
      return Promise.resolve({body: []});
    }
  }

  async musanedTransactionDetails(
    req: MusanedTransactionDetailsRequest
  ): Promise<MusanedTransactionDetailsResponse> {
    const FUNCTION_URL = 'v1/musaned/transaction-details';
    const requestData = this.musanedTransactionDetailsReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.GENERAL},
        {},
        msgRqHdr,
        requestData,
        {},
        true,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.musanedTransactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generateAccountStatementRequest(
    req: GenerateAccountStatementRequestReqType
  ): Promise<GenerateAccountStatementResponse> {
    const FUNCTION_URL = 'v1/accounts/statement/request';

    const requestData = this.generateAccountStatementRequestReq(req);
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.ACCOUNTSTATEMENT,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return this.generateAccountStatementRequestRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getStatus(
    req: GetStatusReqType
  ): Promise<BaseResponse<GetStatusResType>> {
    const requestData = this.getStatusReq(req);
    const FUNCTION_URL = '/status?' + requestData;
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.SURVEY},
        {},
        msgRqHdr,
        {},
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );
      return Promise.resolve(this.getStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAgentName(
    req: GetAgentNameRequest
  ): Promise<BaseResponse<GetAgentNameResponse>> {
    const FUNCTION_URL = 'v1/unified/currency/mg/receiveAgentId';
    const msgRqHdr: APIHeaderType = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.WALLET},
        {},
        msgRqHdr,
        req,
        {},
        false,
        DEFAULT_QUERY_OPTIONS
      );

      const result = this.getAgentIdRes(response);

      return Promise.resolve(result);
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Transactions;
