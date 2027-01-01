// @flow
import type {APIResponseType} from 'src/util/types';

export interface MusandInterface {
  getMusanedLaborersInformation(
    req: GetMusanedLaborersInformationReqType
  ): Promise<{body: GetMusanedLaborersInformationResType} & APIResponseType>;
  getMusandPreviousSalary(
    req: GetMusanedPreviousSalaryReqType
  ): Promise<{body: GetMusanedPreviousSalaryResType} & APIResponseType>;
  executeMusanedSalary(
    req: ExecuteMusanedSalaryReqType
  ): Promise<{body: ExecuteMusanedSalaryResType} & APIResponseType>;
  validateMusanedSalary(
    req: ValidateMusandSalaryReqType
  ): Promise<{body: ValidateMusandSalaryResType} & APIResponseType>;
}

export type GetMusanedLaborersInformationReqType = {
  dateOfBirth?: string,
  iqamaExpiryDate?: string,
};

export type GetMusanedLaborersInformationResType = {
  sponsorInfo: {
    sponsorId: string,
    sponsorName: string,
    sponsorNationality: string,
    sponsorDateOfBirth: string,
  },
  laborInfoList: LaborInfoListType[],
};

export type LaborInfoListType = {
  laborName: string,
  laborID: string,
  laborBorder: string,
  laborNationality: string,
  laborNationalityEn: string,
  contractNo: string,
  payrollAmt: number,
  amountOutstanding: number,
  occupationName: string,
  occupationNameEn: string,
  lastPaidSalaryDate: string,
  laborStatus: string,
  LaborStatusEn: string,
  laborSalarySource: string,
  laborIqamaExpiryDate: string,
  LaborIqamaIssueDate: string,
  urpayUserFlag: boolean,
  image: string,
  mobile: string,
};

export type GetMusanedPreviousSalaryReqType = {
  consumerId?: string,
  poiNumber?: string,
  poiType?: string,
};

/** `payerConsumer` on GET musaned/.../get-previous-salary response body. */
export type MusanedPreviousSalaryPayerConsumerType = {
  arabicName?: string,
  englishName?: string,
  id?: string,
  logoUrl?: string,
  mobile?: string,
  /** API spelling */
  preferedLanguage?: string,
};

/** Body of GET musaned/{consumerId}/get-previous-salary (success). */
export type GetMusanedPreviousSalaryResType = {
  description?: string,
  errorCode?: string,
  errorMessage?: string,
  justification?: string,
  monthlySalaryAmount?: number,
  netAmount?: number,
  payerConsumer?: MusanedPreviousSalaryPayerConsumerType,
  payrollDate?: string[],
  salaryTransactionNumber?: string,
  salaryType?: string,
  totalAmount?: number,
  transferStatus?: string,
  transferStatusDate?: string,
  /** Older responses; prefer `monthlySalaryAmount`. */
  salaryAmount?: number,
  /** Present on some salary-detail responses. */
  VAT?: number,
  fees?: number,
};

export type ValidateMusandSalaryReqType = {
  sourceWalletNumber?: string,
  employerConsumerId?: string,
  /** Delegation sponsor / payer when paying under delegated authority (optional in API). */
  payerConsumerId?: string,
  laborerPoi?: any,
  laborBorder?: string,
  payrollAmount?: number,
  numberOfMonths?: integer,
  salaryStartDate?: string,
  salaryEndDate?: string,
  salaryType?: string,
  amountAfterDeduction?: number,
  deductionReason?: string,
  customSalaryAmount?: number,
  description?: string,
  justification?: string,
};
export type LaborFees = {
  category?: string,
  feeAmount?: any,
  isVisible?: boolean,
  mode?: string,
  type?: string,
  vatAmount?: any,
  percentage?: number,
};
export type ValidateMusandSalaryResType = {
  totalSalaryAmount?: number,
  totalTransactionAmount?: number,
  fees?: LaborFees[],
  isDuplicate?: boolean,
};

export type ExecuteMusanedSalaryReqType = {
  sourceWalletNumber?: string,
  employerConsumerId?: string,
  payerConsumerId?: string,
  laborerPoi?: any,
  laborBorder?: string,
  payrollAmount?: number,
  numberOfMonths?: integer,
  salaryStartDate?: string,
  salaryEndDate?: string,
  salaryType?: string,
  amountAfterDeduction?: number,
  deductionReason?: string,
  customSalaryAmount?: number,
  description?: string,
  justification?: string,
};
export type ExecuteMusanedSalaryResType = {
  referenceNumber?: string,
  totalSalaryAmount?: number,
  totalTransactionAmount?: number,
  fees?: LaborFees[],
};

export type MusanedDelegationLaborerPoiDetailType = {
  poiNumber: string,
  poiType: string,
};

/** POST validate & POST create — `startMonth` / `endMonth` as `yyyy-MM` (backend contract). */
export type MusanedDelegationWriteRqType = {
  delegatedMobileNumber: string,
  delegatedLaborersPOIDetails: MusanedDelegationLaborerPoiDetailType[],
  description?: string,
  startMonth: string,
  endMonth: string,
};

/** POST create — body.delegationRequestId, body.status */
export type CreateMusanedDelegationResType = {
  delegationRequestId?: string,
  status?: string,
};

export type DeleteMusanedDelegationRqType = {
  delegationRequestId: string,
};

export type UpdateMusanedDelegationStatusRqType = {
  delegationRequestId: string,
  newStatus: string,
};

export type MusanedDelegatedListQueryType = {
  /** Delegatee filter (e.g. **To me** tab). */
  delegatedConsumerId?: string,
  /** Creator filter (e.g. **From me** tab). */
  createdConsumerId?: string,
  /** If true, response includes `delegatedLaborers` inside each request. */
  includeLaborers?: boolean,
  limit: string | number,
  offset: string | number,
  status?: string,
};

export type GetMusanedDelegatedRequestDetailsRqType = {
  delegationRequestId: string,
  createdConsumerId?: string,
  delegatedConsumerId?: string,
  includeLaborers?: boolean,
  status?: string,
};

export type MusanedDelegationStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'COMPLETED'
  | 'EXPIRED'
  | 'REVOKED';

export type CreateAndUpdateDetails = {
  createDate?: string,
  createUser?: string,
  updateDate?: string,
  updateUser?: string,
};

/** Name blocks on `createdConsumer` / `delegatedConsumer`. */
export type MusanedDelegationConsumerNameParts = {
  familyName?: string,
  fatherName?: string,
  firstName?: string,
  fullName?: string,
  grandFatherName?: string,
};

export type MusanedDelegationConsumer = {
  id?: string,
  mobile?: string,
  email?: string,
  consumerNameAr?: MusanedDelegationConsumerNameParts,
  consumerNameEn?: MusanedDelegationConsumerNameParts,
};

/**
 * Labor row under `delegationRequest.delegatedLaborers` (GET delegationRequest/{id})
 * and `delegatedLaborers[].laborer` (GET delegatedLaborers).
 */
export type MusanedDelegatedLaborerDetail = {
  LaborerIqamaExpiryDate?: string,
  LaborerIqamaIssueDate?: string,
  isUrpayUser?: boolean,
  laborStatus?: string,
  laborerBorder?: string,
  laborerConsumerId?: string,
  laborerMobileNumber?: string,
  laborerName?: string,
  laborerNationality?: string,
  laborerPartyStatus?: string,
  laborerPoi?: {
    poiNumber?: string,
    poiType?: string,
  },
  monthlySalaryAmount?: number,
  occupationType?: string,
};

/** `delegationRequestDetails` inside GET delegationRequest/{id} `body.delegationRequest`. */
export type DelegationRequestDetails = {
  id?: string,
  status?: MusanedDelegationStatus | string,
  startMonth?: string,
  endMonth?: string,
  delegatedOn?: string,
  createdConsumer?: MusanedDelegationConsumer,
  delegatedConsumer?: MusanedDelegationConsumer,
  createAndUpdateDetails?: CreateAndUpdateDetails,
  /** Legacy / list payloads may expose ids only. */
  createdConsumerId?: string,
  delegatedConsumerId?: string,
  description?: string,
};

/** `body.delegationRequest` on GET delegationRequest/{id} and list items with laborers. */
export type DelegationRequestWithAmount = {
  delegationRequestDetails?: DelegationRequestDetails,
  delegatedLaborers?: MusanedDelegatedLaborerDetail[],
  totalAmount?: number,
};

export type GetMusanedDelegatedRequestListResType = {
  /** Backward-compatible alias for `delegationRequestsCount`. */
  count?: number,
  delegationRequestsCount?: number,
  delegationRequests?: DelegationRequestWithAmount[],
};

/** HTTP `header` on GET delegationRequest/{id} (optional on mapped client result). */
export type MusanedDelegatedRequestDetailsHeaderType = {
  requestId?: string,
  status?: {
    code?: string,
    description?: string,
  },
};

export type GetMusanedDelegatedRequestDetailsResType = {
  delegationRequest?: DelegationRequestWithAmount,
  header?: MusanedDelegatedRequestDetailsHeaderType,
};

export type DelegationRequestLaborersDetails = {
  createAndUpdateDetails?: CreateAndUpdateDetails,
  createdConsumerId?: string,
  delegatedConsumerId?: string,
  description?: string,
  endMonth?: string,
  id?: string,
  startMonth?: string,
  status?: string,
  laborers?: any[],
};

/** One row inside `delegatedLaborers[].delegationRequests[]`. */
export type MusanedDelegationRequestInLaborerGroup = {
  id?: string,
  status?: string,
  description?: string,
  startMonth?: string,
  endMonth?: string,
  delegatedOn?: string,
  createdConsumer?: MusanedDelegationConsumer,
  delegatedConsumer?: MusanedDelegationConsumer,
};

/** One element of `body.delegatedLaborers`. */
export type MusanedDelegatedLaborerGroup = {
  delegationRequests?: MusanedDelegationRequestInLaborerGroup[],
  laborer?: MusanedDelegatedLaborerDetail,
};

/** Success `body` for GET delegatedLaborers. */
export type GetMusanedDelegatedLaborerListBodyType = {
  count?: number,
  delegatedLaborers?: MusanedDelegatedLaborerGroup[],
};

export type GetMusanedDelegatedLaborerListResType = {
  header?: any,
  body?: GetMusanedDelegatedLaborerListBodyType,
  count?: number,
  delegatedLaborers?: MusanedDelegatedLaborerGroup[],
  /** Mirrors `count` when API uses `totalDelegatedLaborersCount`. */
  totalDelegatedLaborersCount?: number,
  /** Legacy flat list when API returns `delegationRequests` at body root (older contract). */
  delegationRequests?: DelegationRequestLaborersDetails[],
};
