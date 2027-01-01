//@flow

import CancelEmkanApplication from './mutation/cancelEmkanApplication';
import {ConfirmEmkanApplication} from './mutation/confirmEmkanApplication';
import CreateCustomer from './mutation/createCustomer';
import GenerateOTP from './mutation/generateOTP';
import SetDeclaration from './mutation/setDeclaration';
import SubmitApplication from './mutation/submitApplication';
import UploadEmkanDocument from './mutation/uploadEmkanDocument';
import GetApplications from './query/getApplications';
import GetDeclaration from './query/getDeclaration';
import GetEmkanEligibility from './query/getEmkanEligibility';
import getEmkanRequiredDocuments from './query/getEmkanRequiredDocuments';
import GetLookups from './query/getLookups';

//@flow
export type EmkanPurposeOfFinance =
  | 'PRRPVEH'
  | 'HMREN'
  | 'WEXP'
  | 'VACEXP'
  | 'EDUEXP'
  | 'CONGIN'
  | 'MEDTRT'
  | 'DBTCON'
  | 'EMRGEXP'
  | 'OTHP';

export type EmkanHousingType = 'RENTH' | 'HOWN' | 'LIVOTH' | 'EMPLYR' | 'OTHRS';

export type EmkanWorkingStatus = 'SAL' | 'RTD' | 'STU';

export type EmkanMartialStatus = 'SINGLE' | 'DIVORCED' | 'WIDOWER' | 'MARRIED';

export type EmkanEmployment = {
  sectorId: EmkanSectorId,
  departmentID: string,
  wage: EmkanWage,
  customerWage: EmkanCustomerWage,
  employerName: string,
  dateOfJoining: string,
  employmentStatus: string,
  isMilitary?: boolean,
  militaryRank: EmkanMilitaryRank | '',
};
export type EmkanSectorId = 'GOV' | 'STU' | 'SGV';
export type EmkanWage = {
  basic: number,
  housing: number,
  otherAllowance: number,
};
export type EmkanMilitaryRank =
  | 'JUNDI'
  | 'JUNDIA'
  | 'AREEF'
  | 'WAKEEL'
  | 'RAQEEB'
  | 'RAQEEBA'
  | 'RAEES'
  | 'MULAZIM'
  | 'MULAZIMA'
  | 'NAQEEB'
  | 'RAED'
  | 'MUQADAM'
  | 'AQEED'
  | 'AUMEED'
  | 'LOWAA';

export type EmkanCustomerWage = {
  basic: number,
  housing: number,
  otherAllowance?: number,
  extraIncome?: number,
};
export type EmkanExpenses = {
  housing: number,
  expatFees: number,
  foodBeverage: number,
  utilities: number,
  healthInsurance: number,
  transportation: number,
  communication: number,
  education: number,
  totalObligations: number,
  hasOtherLoans: boolean,
  numberDependentsWithEducationalFees: number,
  homeServant: number,
  otherFutureExpense: number,
};
export type EmkanApplication = {
  applicationId: string,
  applicationCreationDate: string,
  applicationLastSyncDate: string,
  applicationStatus: string,
};

export type EmkanAPICallClassKeys =
  | 'GetApplications'
  | 'GetEmkanRequiredDocuments'
  | 'GetEmkanEligibility'
  | 'GetDeclaration'
  | 'GetLookups'
  | 'SetDeclaration'
  | 'SubmitApplication'
  | 'GenerateOTP'
  | 'CreateCustomer'
  | 'UploadEmkanDocument'
  | 'ConfirmEmkanApplication'
  | 'CancelEmkanApplication';

export type EmkanAPICallClass =
  | GetApplications
  | getEmkanRequiredDocuments
  | GetEmkanEligibility
  | GetDeclaration
  | GetLookups
  | SetDeclaration
  | SubmitApplication
  | GenerateOTP
  | CreateCustomer
  | UploadEmkanDocument
  | ConfirmEmkanApplication
  | CancelEmkanApplication;
