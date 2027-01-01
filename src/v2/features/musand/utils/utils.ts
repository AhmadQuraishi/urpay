import moment, {Moment} from 'moment';
import { DEDUCTION_REASON, MUSANED_SALARY_TYPES, OTHER_REASON } from '../constants';
import { DeductionReasonType, OtherReasonType } from '../screens/payEmployeeSalary/steps/confirmation';

export const formatDate = (
  date: Moment | Date | string,
  format: string = 'DD.MM.YYYY',
): string => moment(date).locale('en').format(format);

export const parseAmount = (amount: string | number) => {
  return parseFloat(String(amount).replace(/,/g, '')) || 0;
}

export const formatDay = (day) => {
  if (day < 1 || day >= 29) {
    return 'Invalid day';
  }

  const getSuffix = (day) => {
    if (day >= 11 && day <= 13) return 'th';
    const lastDigit = day % 10;
    switch (lastDigit) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };

  return `${day}${getSuffix(day)} of the month`;
};


export const getMonthDifference = (dateStr1, dateStr2) => {
  const date1 = new Date(dateStr1);
  const date2 = new Date(dateStr2);

  const year1 = date1.getUTCFullYear();
  const year2 = date2.getUTCFullYear();
  const month1 = date1.getUTCMonth(); // 0-based (0 = January)
  const month2 = date2.getUTCMonth();

  const totalMonths1 = year1 * 12 + month1;
  const totalMonths2 = year2 * 12 + month2;

  const diff = Math.abs(totalMonths2 - totalMonths1) + 1; // +1 to include both months

  return Number.isNaN(diff) ? 0 : diff;
}

export const getTranslatedSalaryType = (salaryType: string) => {
  switch (salaryType) {
    case MUSANED_SALARY_TYPES.FULL_SALARY:
      return { key: 'Full.IconicButton' };
    case MUSANED_SALARY_TYPES.ADVANCED_SALARY:
      return { key: 'Advanced.IconicButton' };
    case MUSANED_SALARY_TYPES.DEDUCTED_SALARY:
      return { key: 'Deducted.IconicButton' };
    case MUSANED_SALARY_TYPES.OTHER_SALARY:
      return { key: 'Other.IconicButton' };
  }
};

export const getTranslatedDeductionReason = (deductionReason: DeductionReasonType) => {
  switch (deductionReason) {
    case DEDUCTION_REASON.ADVANCE_SALARY:
      return { key: 'neoMusand.Deducted.Option1' };
    case DEDUCTION_REASON.RENT_HOUSING:
      return { key: 'neoMusand.Deducted.Option2' };
    case DEDUCTION_REASON.LOAN:
      return { key: 'neoMusand.Deducted.Option3' };
    case DEDUCTION_REASON.OTHERS:
      return { key: 'neoMusand.Deducted.Option4' };
  }
};

export const getTranslatedOtherReason = (otherReason: OtherReasonType) => {
  switch (otherReason) {
    case OTHER_REASON.OVERTIME:
      return { key: 'neoMusand.Other.Label' };
    case OTHER_REASON.BONUS:
      return { key: 'neoMusand.Other.Label2' };
    case OTHER_REASON.GIFT:
      return { key: 'neoMusand.Other.Label3' };
    case OTHER_REASON.OTHER:
      return { key: 'neoMusand.Other.Label4' };
  }
};

