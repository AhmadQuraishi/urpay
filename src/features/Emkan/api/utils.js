import moment from 'moment';
import _ from "lodash";

const isNum = (val) => {
  return /^-?\d+$/.test(val);
};
export const emkanDeclaration = (req) => {
  if(req.declaration) {
    req.declaration.isRealBeneficiary = _.get(req, 'declaration.isRealBeneficiary', false) ? 1 : 0;
    req.declaration.politicalExposed = _.get(req, 'declaration.politicalExposed', false) ? 1 : 0;
  }
  return {
    purposeOfFinance: req.declaration.purposeOfFinance,
    familySize: req?.declaration?.familySize?.toString(),
    housingType: req.declaration.housingType,
    workingStatus: req.declaration.workingStatus,
    martialStatus: req.declaration.martialStatus,
    occupationId: req.declaration.occupationId,
    politicalExposed: req.declaration.politicalExposed,
    isRealBeneficiary: req.declaration.isRealBeneficiary,
    expenses: {
      foodBeverage: req.declaration.expenses?.foodBeverage,
      housing: req.declaration.expenses?.housing,
      utilities: req.declaration.expenses?.utilities,
      healthInsurance: req.declaration.expenses?.healthInsurance,
      transportation: req.declaration.expenses?.transportation,
      communication: req.declaration.expenses?.communication,
      education: req.declaration.expenses?.education,
      homeServant: req.declaration.expenses?.homeServant,
      expatFees: req.declaration.expenses?.expatFees,
      otherFutureExpense: req.declaration.expenses?.otherFutureExpense,
      numberDependentsWithEducationalFees:
        req.declaration.expenses?.numberDependentsWithEducationalFees,
      hasOtherLoans: req.declaration.expenses?.hasOtherLoans,
      totalObligations: req.declaration.expenses?.totalObligations,
    },
    employment: {
      sectorId: req.declaration.employment?.sectorId,
      departmentID: req.declaration.employment?.departmentID,
      wage: {
        basic: req?.declaration?.employment?.wage?.basic,
        housing: req?.declaration?.employment.wage?.housing,
        otherAllowance: req?.declaration?.employment?.wage?.otherAllowance,
      },
      customerWage: {
        basic: req.declaration.employment?.customerWage?.basic,
        housing: req.declaration.employment?.customerWage?.housing,
        otherAllowance: !isNum(
          req.declaration.employment?.customerWage?.otherAllowance,
        )
          ? 0
          : req.declaration.employment?.customerWage?.otherAllowance ?? 0,
        extraIncome: !isNum(
          req.declaration.employment?.customerWage?.extraIncome,
        )
          ? 0
          : req.declaration.employment?.customerWage?.extraIncome,
      },
      employerName: req.declaration.employment?.employerName,
      dateOfJoining:
        moment(req.declaration.employment.dateOfJoining)
          .locale('en')
          .format('YYYY-MM-DD') === 'Invalid Date'
          ? req.declaration.employment.dateOfJoining
          : moment(req.declaration.employment.dateOfJoining)
              .locale('en')
              .format('YYYY-MM-DD'),
      employmentStatus: req.declaration.employment?.employmentStatus,
      militaryRank: req.declaration.employment?.militaryRank,
    },
  };
};
