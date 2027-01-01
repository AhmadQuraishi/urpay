import {
  APIHeaderType,
  APIResponseType,
  CallAPITypes,
  ReactQueryOptionsTypes,
} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {APIResponseStructureType} from 'src/types/utils';
import DrahimMapping from './drahim.mapping';
import type {
  GetDrahimUserStatusResType,
  InitiateDrahimRegistrationReqType,
  InitiateDrahimRegistrationResType,
  ExecuteDrahimRegistrationReqType,
  ExecuteDrahimRegistrationResType,
  GetDrahimPortfoliosResType,
  GetDrahimUserDetailsResType,
  ListDrahimAccountsReqType,
  ListDrahimAccountsResType,
  GetDrahimAccountByIdResType,
  CreateDrahimAccountReqType,
  CreateDrahimAccountResType,
  ValidateWalletDrahimTransferReqType,
  ValidateWalletDrahimTransferResType,
  ExecuteWalletDrahimTransferReqType,
  ExecuteWalletDrahimTransferResType,
  WithdrawFromDrahimAccountReqType,
  WithdrawFromDrahimAccountResType,
  CheckDrahimWithdrawalAmountReqType,
  CheckDrahimWithdrawalAmountResType,
  GetDrahimTransactionByIdResType,
  ListDrahimTransactionsReqType,
  ListDrahimTransactionsResType,
} from './drahim.types';
// import mockData from './mocks/data.json';

class DrahimApi extends DrahimMapping {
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

  async getUserStatus(): Promise<
    {body: GetDrahimUserStatusResType | null} & APIResponseType,
  > {
    const FUNCTION_URL = 'v1/drahim/user/status';
    const msgRqHdr = {} as APIHeaderType;

    try {
      // TEMP: mock data restored for the KYC flow until the real endpoint is ready.
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      // await new Promise((resolve) => setTimeout(resolve, 1500));

      // const response = await Promise.resolve({
      //   header: {
      //     requestId: 'MOCK_REQUEST_ID',
      //     status: {
      //       code: 'I000000',
      //       description: 'Success',
      //     },
      //   },
      //   body: mockData,
      // });

      return this.getUserStatusRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiateRegistration(
    req: InitiateDrahimRegistrationReqType
  ): Promise<{body: InitiateDrahimRegistrationResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/registeration/initiate';
    const requestData = this.initiateRegistrationReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );

      return this.initiateRegistrationRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeRegistration(
    req: ExecuteDrahimRegistrationReqType
  ): Promise<{body: ExecuteDrahimRegistrationResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/registeration/execute';
    const requestData = this.executeRegistrationReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );

      return this.executeRegistrationRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPortfolios(): Promise<
    {body: GetDrahimPortfoliosResType | null} & APIResponseType,
  > {
    const FUNCTION_URL = 'v1/drahim/account/portfolios';
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.getPortfoliosRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUserDetails(): Promise<
    {body: GetDrahimUserDetailsResType | null} & APIResponseType,
  > {
    const FUNCTION_URL = 'v1/drahim/user';
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.getUserDetailsRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async listAccounts(
    req: ListDrahimAccountsReqType = {}
  ): Promise<{body: ListDrahimAccountsResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/accounts';
    const requestData = this.listAccountsReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.listAccountsRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAccountById(
    accountId: string
  ): Promise<{body: GetDrahimAccountByIdResType | null} & APIResponseType> {
    const FUNCTION_URL = `v1/drahim/accounts/${accountId}`;
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.getAccountByIdRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createAccount(
    req: CreateDrahimAccountReqType
  ): Promise<{body: CreateDrahimAccountResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/account';
    const requestData = this.createAccountReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );

      return this.createAccountRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateTransfer(
    req: ValidateWalletDrahimTransferReqType
  ): Promise<{body: ValidateWalletDrahimTransferResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/transfer/validate';
    const requestData = this.validateTransferReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );

      return this.validateTransferRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeTransfer(
    req: ExecuteWalletDrahimTransferReqType
  ): Promise<{body: ExecuteWalletDrahimTransferResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/transfer/execute';
    const requestData = this.executeTransferReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );

      return this.executeTransferRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async withdrawFromAccount(
    accountId: string,
    req: WithdrawFromDrahimAccountReqType
  ): Promise<{body: WithdrawFromDrahimAccountResType | null} & APIResponseType> {
    const FUNCTION_URL = `v1/drahim/accounts/${accountId}/withdrawal`;
    const requestData = this.withdrawFromAccountReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );

      return this.withdrawFromAccountRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async checkWithdrawalAmount(
    req: CheckDrahimWithdrawalAmountReqType
  ): Promise<{body: CheckDrahimWithdrawalAmountResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/user/withdrawal/check';
    const requestData = this.checkWithdrawalAmountReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.checkWithdrawalAmountRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransactionById(
    transactionId: string
  ): Promise<{body: GetDrahimTransactionByIdResType | null} & APIResponseType> {
    const FUNCTION_URL = `v1/drahim/transactions/${transactionId}`;
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.getTransactionByIdRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async listTransactions(
    req: ListDrahimTransactionsReqType = {}
  ): Promise<{body: ListDrahimTransactionsResType | null} & APIResponseType> {
    const FUNCTION_URL = 'v1/drahim/transactions';
    const requestData = this.listTransactionsReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.listTransactionsRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default DrahimApi;

