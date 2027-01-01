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

export type GetMusanedPreviousSalaryResType = {
  justification?: string,
  netAmount?: number,
  payrollDate?: [],
  salaryAmount?: number,
  salaryType?: string,
  transferStatus?: string,
  transferStatusDate?: string,
  errorMessage?: string,
  errorCode?: string,
  monthlySalaryAmount?: number,
  totalAmount?: number,
  payerConsumer?: {
    id?: string | number,
    arabicName?: string,
    englishName?: string,
  },
  salaryTransactionNumber?: string,
  VAT?: number,
  fees?: number,
  description?: string,
};

export type ValidateMusandSalaryReqType = {
  sourceWalletNumber?: string,
  employerConsumerId?: string,
  laborerPoi?: any,
  laborBorder?: string,
  payrollAmount?: number,
  numberOfMonths?: number,
  salaryStartDate?: string,
  salaryEndDate?: string,
  salaryType?: string,
  amountAfterDeduction?: number,
  deductionReason?: string,
  customSalaryAmount?: number,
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
  laborerPoi?: any,
  laborBorder?: string,
  payrollAmount?: number,
  numberOfMonths?: number,
  salaryStartDate?: string,
  salaryEndDate?: string,
  salaryType?: string,
  amountAfterDeduction?: number,
  deductionReason?: string,
  customSalaryAmount: number,
};
export type ExecuteMusanedSalaryResType = {
  referenceNumber?: string,
  totalSalaryAmount?: number,
  totalTransactionAmount?: number,
  fees?: LaborFees[],
};

export type GetMusanedDelegatedLaborerListReqType = {
  delegatedConsumerId: string,
  limit: number,
  offset: number,
  status?: string,
};

export type DelegatedLaborerDetail = {
  laborID?: string,
  laborName?: string,
  monthlySalaryAmount?: number,
  payrollAmt?: number,
  occupationType?: string,
  occupationNameEn?: string,
  isUrpayUser?: boolean,
  urpayUserFlag?: boolean,
  image?: string,
  mobile?: string,
  laborerPoi?: {
    poiNumber?: string,
    poiType?: string,
  },
};

export type DelegatedLaborerGroup = {
  laborer?: DelegatedLaborerDetail,
  delegationRequests?: any[],
};

export type GetMusanedDelegatedLaborerListResType = {
  body?: {
    count?: number,
    delegatedLaborers?: DelegatedLaborerGroup[],
  },
  count?: number,
  delegatedLaborers?: DelegatedLaborerGroup[],
  withError?: boolean,
  errorCode?: string,
};
