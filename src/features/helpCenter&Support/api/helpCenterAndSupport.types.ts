import type {APIResponseType} from 'src/util/types';

export interface HelpAndSupportInterface {
  createCase(
    req: CreateCaseRequestType
  ): Promise<{body: CreateCaseResType} & APIResponseType>;
  getTicketList(
    req: RetrieveTicketList
  ): Promise<{body: GetCaseListResType} & APIResponseType>;
  getTicketDetails(
    req: RetreiveCaseRequestType
  ): Promise<{body: RetrieveCaseResType} & APIResponseType>;
  cancelTicket(req: {caseNumber: string}): Promise<APIResponseType>;
  reopenTicket(req: {
    caseNumber: string;
    description: string;
  }): Promise<APIResponseType>;
  getMostViewed(
    req: getMostViewedReqType
  ): Promise<{body: getMostViewedResType} & APIResponseType>;
  getCategories(
    req: getCategoryReqType
  ): Promise<{body: getCategoryResType} & APIResponseType>;
  getFAQbyCategories(
    req: getFAQbyCategoriesReqType
  ): Promise<{body: getFAQbyCategoriesResType} & APIResponseType>;
  getSearch(
    req: getSearchReqType
  ): Promise<{body: getSearchResType} & APIResponseType>;
  getLovCities(
    req: getLovCitiesReqType
  ): Promise<{body: getLovCitiesResType} & APIResponseType>;
  getLovCitiesAr(
    req: getLovCitiesReqType
  ): Promise<{body: getLovCitiesResType} & APIResponseType>;
  getCitiesOffers(
    req: getLovCitiesResType
  ): Promise<{body: getLovCitiesResType} & APIResponseType>;
  getLovCarBrands(
    req: getLovCarBrandReqType
  ): Promise<{body: getLovCarBrandResType} & APIResponseType>;
  getLovCarTypes(
    req: getLovCarTypeReqType
  ): Promise<{body: getLovCarTypeResType} & APIResponseType>;
  getLovCarColors(
    req: getLovCarColorReqType
  ): Promise<{body: getLovCarColorResType} & APIResponseType>;
  dataAccessTicketResultInquiry(
    req: DataAccessTicketResultInquiryReqType
  ): Promise<{body: DataAccessTicketResultInquiryResType} & APIResponseType>;
}

export type getMostViewedReqType = {};
export type getMostViewedResType = {};
export type getCategoryReqType = {};
export type getCategoryResType = {};
export type getFAQbyCategoriesReqType = {};
export type getFAQbyCategoriesResType = {};
export type getSearchReqType = {};
export type getSearchResType = {};
export type getLovCitiesReqType = {};
export type getLovCitiesResType = {};
export type getLovCarBrandReqType = {};
export type getLovCarBrandResType = {};
export type getLovCarTypeReqType = {};
export type getLovCarTypeResType = {};
export type getLovCarColorReqType = {};
export type getLovCarColorResType = {};

// used
export type CreateCaseRequestType = {
  classificationCode: string;
  caseDescription: string;
  attributes: Array<AttributeType>;
};

// used

export type RetrieveTicketList = {
  statusCategory?: 'Opened' | 'Completed';
  offset?: number;
  limit?: number;
};

// used
export type RetreiveCaseRequestType = {
  caseNumber: string;
};

// used
export type GetCaseListResType = {
  body: GetCaseListResBodyType;
};
export type AttributeType = {
  key: string;
  value: object;
};

// used
export type RetrieveCaseResType = {
  header: HeaderType;
  body: GetCaseListResBodyType;
};

// used
export type GetCaseListResBodyType = {
  totalCount: number;
  count: number;
  caseRecords: Array<Array<{key: string; value: string}>>;
};

export type CreateCaseResType = {
  header: HeaderType;
  body: CreateCaseResBodyType;
};

export type CreateCaseResBodyType = {
  caseNumber: string;
};

export type HeaderType = {
  requestId: string;
  status: StatusType;
};

export type StatusType = {
  code: string;
  description: string;
};

export type UserTicket = {
  Ticket: string;
  Status: string;
  CreationDate: string;
  ServiceCategory: string;
  IssueType: string;
};

// Data Access Ticket Result Inquiry API Types
export type DataAccessTicketResultInquiryReqType = {
  ticketId: string;
};

export type DataAccessTicketResultInquiryResType = {
  header: HeaderType;
  body: {
    creationTimestamp: string;
    report: string; // Base64 encoded PDF
  };
};
