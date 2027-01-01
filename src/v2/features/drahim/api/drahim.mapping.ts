import type {
  APIResponseStructureType,
  APIResponseType,
} from 'src/types/utils';
import {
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

class DrahimMapping {
  validate: (res: APIResponseStructureType['header']) => any;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getUserStatusRes(
    res: any
  ): {body: GetDrahimUserStatusResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  initiateRegistrationReq(req: InitiateDrahimRegistrationReqType): any {
    return req;
  }

  initiateRegistrationRes(
    res: any
  ): {body: InitiateDrahimRegistrationResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  executeRegistrationReq(req: ExecuteDrahimRegistrationReqType): any {
    return req;
  }

  executeRegistrationRes(
    res: any
  ): {body: ExecuteDrahimRegistrationResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  getPortfoliosRes(
    res: any
  ): {body: GetDrahimPortfoliosResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  getUserDetailsRes(
    res: any
  ): {body: GetDrahimUserDetailsResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  listAccountsReq(req: ListDrahimAccountsReqType): any {
    return req;
  }

  listAccountsRes(
    res: any
  ): {body: ListDrahimAccountsResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  getAccountByIdRes(
    res: any
  ): {body: GetDrahimAccountByIdResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  createAccountReq(req: CreateDrahimAccountReqType): any {
    return req;
  }

  createAccountRes(
    res: any
  ): {body: CreateDrahimAccountResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  validateTransferReq(req: ValidateWalletDrahimTransferReqType): any {
    return req;
  }

  validateTransferRes(
    res: any
  ): {body: ValidateWalletDrahimTransferResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  executeTransferReq(req: ExecuteWalletDrahimTransferReqType): any {
    return req;
  }

  executeTransferRes(
    res: any
  ): {body: ExecuteWalletDrahimTransferResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  withdrawFromAccountReq(req: WithdrawFromDrahimAccountReqType): any {
    return req;
  }

  withdrawFromAccountRes(
    res: any
  ): {body: WithdrawFromDrahimAccountResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  checkWithdrawalAmountReq(req: CheckDrahimWithdrawalAmountReqType): any {
    return req;
  }

  checkWithdrawalAmountRes(
    res: any
  ): {body: CheckDrahimWithdrawalAmountResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  getTransactionByIdRes(
    res: any
  ): {body: GetDrahimTransactionByIdResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }

  listTransactionsReq(req: ListDrahimTransactionsReqType): any {
    return req;
  }

  listTransactionsRes(
    res: any
  ): {body: ListDrahimTransactionsResType | null} & APIResponseType {
    const header = res?.header;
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
      body: res?.body,
    };
  }
}

export default DrahimMapping;

