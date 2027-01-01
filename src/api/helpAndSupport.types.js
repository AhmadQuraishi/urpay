// @flow

import type {APIResponseType} from '../util/types';

export interface HelpAndSupportInterface {
  createCase(
    req: CreateCaseRequestType
  ): Promise<{body: CreateCaseResType} & APIResponseType>;
}

export type CreateCaseRequestType = {
  classificationCode: string,
  caseDescription: string,
  attributes: Array<AttributeType>,
};

export type RetrieveTicketList = {
  statusCategory?: 'Opened' | 'Completed',
  offset?: number,
  limit?: number,
};

export type RetreiveCaseRequestType = {
  caseNumber: string,
};

export type GetCaseListResType = {
  header: HeaderType,
  body: GetCaseListResBodyType,
};
export type AttributeType = {
  key: string,
  value: Object,
};

export type RetrieveCaseResType = {
  header: HeaderType,
  body: GetCaseListResBodyType,
};

export type GetCaseListResBodyType = {
  caseRecords: Array<Array<{key: string, value: string}>>,
};

export type CreateCaseResType = {
  header: HeaderType,
  body: CreateCaseResBodyType,
};

export type CreateCaseResBodyType = {
  caseNumber: string,
};

export type HeaderType = {
  requestId: string,
  status: StatusType,
};

export type StatusType = {
  code: string,
  description: string,
};

export type UserTicket = {
  Ticket: string,
  Status: string,
  CreationDate: string,
  ServiceCategory: string,
  IssueType: string,
};
