// @flow
import type {APIResponseType} from '../util/types';

export interface IBANLetterInterface {
  generateIBANLetterRequest(
    req: GenerateIBANLetterRequestReqType,
  ): Promise<{body: GenerateIBANLetterRequestResType} & APIResponseType>;
}

export type GenerateIBANLetterRequestReqType = {
  consumerId: string,
  fromDate: string,
  toDate: string,
};

export type GenerateIBANLetterRequestResType = {
  asynchronusReportFlag: boolean,
  requestId: string,
  requestStatus: string,
  statementFile: string,
};
