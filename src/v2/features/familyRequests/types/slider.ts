import {FamilyRequestItem} from '../api/types';

export type ApproveSliderContext = {
  activeStep: number;
  activeStepSetter: (num: number) => void;
  getCurrentBirthDayFun: () => () => void;
  setCurrentKidId: (id: string) => void;
  getCurrentKidId: () => string;
  setCurrentKycInfFun: (value: () => void) => void;
  setCurrentBirthDayFun: (newGet: FamilyRequestItem) => void;
  selectedItem: FamilyRequestItem | null;
  setDateOfBirth: (value: string) => void;
  updateStatuses: (status: boolean) => void;
  setSubmitting: (status: boolean) => void;
};
