// @flow
import type {APIResponseType} from '../util/types';

export interface AccountStatementInterface {
  generateAccountStatementFile(
    req: GenerateAccountStatementFileReqType
  ): Promise<{body: GenerateAccountStatementFileResType} & APIResponseType>;

  generateAccountStatementRequest(
    req: GenerateAccountStatementRequestReqType
  ): Promise<{body: GenerateAccountStatementRequestResType} & APIResponseType>;

  generateInvoicePDF(
    req: GenerateInvoicePDFReqType
  ): Promise<{body: GenerateInvoicePDFResType} & APIResponseType>;
}

export type GenerateAccountStatementFileReqType = {
  consumerId: string,
  requestId: string,
};
export type GenerateAccountStatementFileResType = {};

export type GenerateAccountStatementRequestReqType = {
  consumerId: string,
  fromDate: string,
  toDate: string,
};

export type GenerateAccountStatementRequestResType = {
  asynchronusReportFlag: boolean,
  requestId: string,
  requestStatus: string,
  statementFile: string,
};

export type GenerateInvoicePDFResType = {
  successful: string,
  fileName: string,
  pdfContent: string,
};

export type GenerateInvoicePDFReqType = {
  transactionId: string,
  language?: 'E' | 'A',
};
