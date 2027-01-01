import {FamilyMemberType, FamilyMission} from '../../../../api/family.types';
import {FamilyMissionType} from '../../../../hooks/useFamilyMissionTypes';

type SetStateAction<S> = S | ((prevState: S) => S);
type Dispatch<A> = (value: A) => void;

export type ButtonPressedType = 'DATE' | 'DETAILS' | 'AMOUNT';

export type FamilyMissionContext = {
  submitting: boolean;
  setSubmitting: Dispatch<SetStateAction<boolean>>;
  activeStep: number;
  setActiveStep: Dispatch<SetStateAction<number>>;
  rewardAmount: string;
  setRewardAmount: Dispatch<SetStateAction<string>>;
  savingAmount: string;
  setSavingAmount: Dispatch<SetStateAction<string>>;
  currentKid?: FamilyMemberType;
  startDate: string;
  setStartDate: Dispatch<SetStateAction<string>>;
  endDate: string;
  setEndDate: Dispatch<SetStateAction<string>>;
  missionType: FamilyMission['missionType'] | null;
  setMissionType: Dispatch<SetStateAction<FamilyMission['missionType'] | null>>;
  missionName: string;
  setMissionName: Dispatch<SetStateAction<string>>;
  missionRule: string;
  setMissionRule: Dispatch<SetStateAction<string>>;
  familyMembers: string[];
  setFamilyMembers: Dispatch<SetStateAction<string[]>>;
  buttonPressedType: ButtonPressedType;
  setButtonPressedType: Dispatch<SetStateAction<ButtonPressedType>>;
  missionTypes: FamilyMissionType[];
  missionTypesLoading: boolean;
  missionIconId: string;
  setMissionIconId: Dispatch<SetStateAction<string>>;
  maxBalanceLimit: number;
  clearState: (includeSteps?: boolean, includeDetails?: boolean) => void;
  familyMission?: FamilyMission;
};
