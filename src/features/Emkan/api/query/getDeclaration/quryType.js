//@flow

import type {
  EmkanEmployment,
  EmkanExpenses,
  EmkanHousingType,
  EmkanMartialStatus,
  EmkanPurposeOfFinance,
  EmkanWorkingStatus,
} from '../../APIType';

export type GetDeclarationReqType = {};
export type EmkanDeclaration = {
  purposeOfFinance: EmkanPurposeOfFinance,
  familySize: number,
  familyWithEducationFees: number,
  housingType: EmkanHousingType,
  workingStatus: EmkanWorkingStatus,
  martialStatus: EmkanMartialStatus,
  expenses: EmkanExpenses,
  employment: EmkanEmployment,
};
export type GetDeclarationResType = {
  nid: string,
  eligible: boolean,
  emkanDeclaration: EmkanDeclaration,
};

export type GetDeclaration = {
  eligible: boolean,
  nid: string,
  purposeOfFinance: EmkanPurposeOfFinance,
  familySize: string,
  housingType: EmkanHousingType,
  workingStatus: EmkanWorkingStatus,
  martialStatus: EmkanMartialStatus,
  politicalExposed: number,
  occupationId: string,
  isRealBeneficiary: number,
  expenses: {
    housing: number,
    expatFees: number,
    foodBeverage: number,
    tution: number,
    healthInsurance: number,
    transportation: number,
    totalAdditionalExpenses: number,
    totalObligations: number,
    homeServant: number,
    hasOtherLoans: boolean,
    expatFees: number,
    utilities: number,
    communication: number,
    education: number,
    homeServant: number,
    otherFutureExpense: number,
    numberDependentsWithEducationalFees: number,
  },
  employment: EmkanEmployment,
};
