//@flow

import type {GetDocumentsResType} from '../../api/emkan.types';
import type {EmkanEligibilityStatus} from './api/query/getEmkanEligibility/quryType';

type SetStateAction<S> = S | ((prevState: S) => S);
type Dispatch<A> = (value: A) => void;

export type PersonalInformationType = {
  purposeOfLoan: string,
  martialStatus: string,
  numberOfFamilyMembers: string,
  typeCurrentHousing: string,
  occupation: string,
  workingStatus: string,
  isPolitician: boolean,
  isTrueBeneficiary: boolean,
};

export type EmployerInformationType = {
  department: string,
  dateOfHire: string,
  isMilitary: boolean,
  militaryDepartment: string,
};

export type IncomeInformationType = {
  basicSalary: string,
  housingAllowance: string,
  monthlyExpenses?: string,
  extraIncome?: string,
};

export type MonthlyExpensesType = {
  foodAndBeverage: string,
  housingExpenses: string,
  otherUtilitiesFees: string,
  healthCareAndInsurance: string,
  transportationExpenses: string,
  communicationExpenses: string,
  educationExpenses: string,
  workerWages: string,
  feesOnExpats: string,
  monthlyAdditionalFees: string,
  familyMembersWithEducationalFees: string,
  loanWithOtherBank: boolean,
  bankLoan?: string,
};

export type RequiredFilesType = {
  idCopy: Record<string, number | string> | null,
  salaryCertificate: Record<string, number | string> | null,
};

export type KeyValuePairType = {
  value: string,
  label: string,
  image?: string,
};

export type StepperContentType = {
  title: string,
  description: string,
  hint: string,
};

export type PersonalInformationDatasetType = Record<
  $Keys<Omit<PersonalInformationType, 'isPolitician' | 'isTrueBeneficiary'>>,
  KeyValuePairType[],
>;

export type EmployerInformationDatasetType = Record<
  $Keys<Omit<EmployerInformationType, 'dateOfHire' | 'isMilitary'>>,
  KeyValuePairType[],
>;

export type MonthlyExpensesDatasetType = Record<
  $Keys<Pick<MonthlyExpensesType, 'familyMembersWithEducationalFees'>>,
  KeyValuePairType[],
>;

export type EmkanContext = {
  steps: Partial<Record<EmkanApplicationStep, number>>,
  isButtonDisabled: boolean,
  termsChecked: boolean,
  setTermsChecked: Dispatch<SetStateAction<boolean>>,
  simahChecked: boolean,
  declarationLoading: boolean,
  setSimahChecked: Dispatch<SetStateAction<boolean>>,
  files: null | GetDocumentsResType,
  setFiles: Dispatch<SetStateAction<null | GetDocumentsResType>>,
  userDeclaration: Record<string, any>,
  setUserDeclaration: Dispatch<SetStateAction<Record<string, any>>>,
  saveDeclaration: () => Promise<boolean>,
  isSGV: boolean,
  otpToken: string,
  setOtpToken: Dispatch<SetStateAction<string>>,
  requestId: string,
  setRequestId: Dispatch<SetStateAction<string>>,
  activeStep: number,
  setActiveStep: Dispatch<SetStateAction<number>>,
  personalInfo: PersonalInformationType,
  setPersonalInfo: Dispatch<SetStateAction<PersonalInformationType>>,
  personalInfoDataset: PersonalInformationDatasetType,
  setPersonalInfoDataset: Dispatch<
    SetStateAction<PersonalInformationDatasetType>,
  >,
  employerInfo: EmployerInformationType,
  setEmployerInfo: Dispatch<SetStateAction<EmployerInformationType>>,
  employerInfoDataset: EmployerInformationDatasetType,
  setEmployerInfoDataset: Dispatch<
    SetStateAction<EmployerInformationDatasetType>,
  >,
  incomeInfo: IncomeInformationType,
  setIncomeInfo: Dispatch<SetStateAction<IncomeInformationType>>,
  monthlyExpenses: MonthlyExpensesType,
  setMonthlyExpenses: Dispatch<SetStateAction<MonthlyExpensesType>>,
  monthlyExpensesDataset: MonthlyExpensesDatasetType,
  setMonthlyExpensesDataset: Dispatch<
    SetStateAction<MonthlyExpensesDatasetType>,
  >,
  reviewData: Array<Array<any>>,
  requiredFiles: RequiredFilesType,
  setRequiredFiles: Dispatch<SetStateAction<RequiredFilesType>>,
};

export type ImageOrVideo = {
  type?: string,
  mime?: string,
  uri: string,
  path?: string,
  size: number,
  filename?: string,
};

export type EmkanApplicationStep =
  | 'PERSONAL_INFORMATION'
  | 'EMPLOYER_INFORMATION'
  | 'INCOME_INFORMATION'
  | 'MONTHLY_EXPENSES'
  | 'REVIEW_APPLICATION'
  | 'OTP_VERIFICATION'
  | 'REQUIRED_FILES'
  | 'APPLICATION_SUCCESS';

export type LookupReturnType = {
  workingStatus: Array<{label: string, value: string, image?: string}>,
  sectorId: Array<{label: string, value: string, image?: string}>,
  martialStatus: Array<{label: string, value: string, image?: string}>,
  housingType: Array<{label: string, value: string, image?: string}>,
  militaryRank: Array<{label: string, value: string, image?: string}>,
  ApplicationStatus: Record<string, string>,
  purposeOfFinance: Array<{label: string, value: string, image?: string}>,
  departmentID: Array<{label: string, value: string, image?: string}>,
  occupationId: Array<{label: string, value: string, image?: string}>,
  familySize: Array<{label: string, value: string, image?: string}>,
  numberDependentsWithEducationalFees: Array<{
    label: string,
    value: string,
    image?: string,
  }>,
};

export type SelectedFile = {
  icon: string,
  title: string,
  description: string,
  buttonLabel: string,
  type: string | null,
};

export type SelectedApplication = Record<string, string>;
