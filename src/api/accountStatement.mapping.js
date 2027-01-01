// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  GenerateAccountStatementFileResType,
  GenerateAccountStatementFileReqType,
  GenerateAccountStatementRequestResType,
  GenerateAccountStatementRequestReqType,
  GenerateInvoicePDFResType,
} from './accountStatement.types';

class AccountStatementMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  generateAccountStatementFileReq(req: GenerateAccountStatementFileReqType) {
    return {
      requestId: req.requestId,
    };
  }

  generateAccountStatementFileRes(
    res: any
  ): {body: GenerateAccountStatementFileResType} & APIResponseType {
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
      body: {statementFile: body.statementFile},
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
  ): {body: GenerateAccountStatementRequestResType} & APIResponseType {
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
        asynchronusReportFlag: body.asynchronusReportFlag,
        requestId: body.requestId,
        requestStatus: body.requestStatus,
        statementFile: body.statementFile,
      },
    };
  }

  generateInvoicePDFRes(
    res: any
  ): {body: GenerateInvoicePDFResType} & APIResponseType {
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
}

export default AccountStatementMapping;
