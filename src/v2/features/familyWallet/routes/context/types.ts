import {CategoryItem} from '../../api/types';
import {FamilyMember} from '../../types/familyMember';
import {
  NEW_ACCOUNT_DETAILS,
  SELECTED_ACCOUNT,
  RESET_DATA,
  TOPUP,
  MISSION_ICONS,
  ADD_MISION,
  AUTO_TOPUP,
  MISSION_REWARD,
} from './familyConstants';

export type FamilyMemberData = {
  newAccount?: CreateFMAcount;
  selectedAccount?: FamilyMember;
  topup?: Topup;
  missionIcons?: CategoryItem[];
  addMission?: AddMisson;
  autoTopup?: AutoTopup;
  missionReward?: MissionRewardOtpData;
};

export type CreateFMAcount = {
  id?: string;
  number?: string;
  dateOfBirth?: string;
  familyProspectRelationId?: string;
  relationship?: string;
};

export type Topup = {
  userDetails?: FamilyMember;
  topupDetails?: TopupDetails;
};

export type TopupDetails = {
  topupAmount?: number;
  otpRef?: string;
  otpToken?: string;
  date?: string;
  referenceNumber?: string;
};

export type AutoTopup = {
  timeSlot?: string;
  durationType?: string;
  durationValue?: string;
  amount?: number;
  user?: FamilyMember;
  referenceNumber?: string;
  date?: string;
  otpDetails?: {
    otpRef?: string;
    otpToken?: string;
    date?: string;
  };
};

export type SelectedAccount = {
  account: FamilyMember;
};

export type AddMisson = {
  // set only when editing an existing mission (vs. creating a new one)
  missionId?: string;
  selectedMissionType?: CategoryItem;
  memebers?: FamilyMember[];
  missionName?: string;
  missonDescription?: string;
  // for SAVING missions only — the savings goal the kid is saving toward,
  // entered separately from rewardAmount (the bonus paid on completion)
  savingAmount?: number;
  rewardAmount?: number;
  startDate?: string;
  endDate?: string;
};

export type MissionRewardOtpData = {
  missionId?: string;
  rewardAmount?: number;
  otpRef?: string;
  otpToken?: string;
  date?: string;
};

export type Action =
  | {type: typeof NEW_ACCOUNT_DETAILS; payload: Partial<CreateFMAcount>}
  | {type: typeof SELECTED_ACCOUNT; payload: SelectedAccount}
  | {type: typeof TOPUP; payload: Topup}
  | {type: typeof RESET_DATA}
  | {type: typeof MISSION_ICONS; payload: CategoryItem[]}
  | {type: typeof ADD_MISION; payload: AddMisson}
  | {type: typeof AUTO_TOPUP; payload: AutoTopup}
  | {type: typeof MISSION_REWARD; payload: MissionRewardOtpData};
