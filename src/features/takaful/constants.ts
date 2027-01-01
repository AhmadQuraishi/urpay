//@flow
import type {
  TFormValuesCustom,
  TFromValuesRegistration,
  TPYears,
} from 'src/features/takaful/screens/vehicleForm/types';

export const PLAN_TYPE = {
  TPL: '600460',
  COMPREHENSIVE: '600461',
  WIFI_SMART: '600462',
};

export const PLAN_DETAILS = {
  [PLAN_TYPE.TPL]: {
    colors: '#2193c2',
    lineColors: '#3CB7E7',
    desc: 'Takaful.MotorPlan.Description2',
  },
  [PLAN_TYPE.COMPREHENSIVE]: {
    colors: '#082174',
    lineColors: '#0F39B0',
    desc: 'Takaful.MotorPlan2.Description1',
  },
  [PLAN_TYPE.WIFI_SMART]: {
    colors: '#0f39b1',
    lineColors: '#2259FF',
    desc: 'Takaful.MotorPlan3.Description1',
  },
};

export const INITIAL_VALUES_REGISTRATION: TFromValuesRegistration = {
  sequenceNumber: '',
  startDate: '',
  expectedVehicleValue: '',
  haveTrailer: 1,
  trailerValue: '',
  ownerID: '',
  transferOwnership: 1,
};

export const INITIAL_VALUES_CUSTOM: TFormValuesCustom = {
  customsCardNumber: '',
  productionYear: '',
  startDate: '',
  usageType: '',
  haveTrailer: 1,
  trailerValue: '',
};

export const today = new Date();

const tomorrowDate: Date = new Date();
tomorrowDate.setDate(today.getDate() + 1);

const afterFortyFiveDaysDate: Date = new Date(today);
afterFortyFiveDaysDate.setDate(afterFortyFiveDaysDate.getDate() + 30);

export {tomorrowDate, afterFortyFiveDaysDate};

export const nextYear = today.getFullYear() + 1;

export const PRODUCTION_YEARS: TPYears = Array.from(
  {length: 21},
  (_, index) => {
    const year = String(nextYear - index);
    return {label: year, value: year};
  }
);
