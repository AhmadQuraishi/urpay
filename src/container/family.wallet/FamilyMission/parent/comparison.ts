import moment from 'moment';
import {
  CreateFamilyMissionReqType,
  FamilyMission,
} from '../../../../api/family.types';

export const isDateDifferent = (external: string, local: string) =>
  external !== moment(local, 'DD.MM.YYYY').locale('en').format('YYYY-MM-DD');

export const isStringDifferent = (external?: string, local?: string) =>
  external !== local;

export const isAmountDifferent = (external?: number, local?: number) =>
  external !== local;

export const isEdited = (
  external: FamilyMission,
  local: CreateFamilyMissionReqType
) => {
  console.log(
    isDateDifferent(external.endDate, local.endDate),
    isDateDifferent(external.startDate, local.startDate),
    isStringDifferent(external.missionName, local.missionName),
    isStringDifferent(external.missionRule || '', local.missionRule || ''),
    isStringDifferent(external.missionIconId || '', local.missionIconId || ''),
    isAmountDifferent(external.rewardAmount, local.rewardAmount),
    isAmountDifferent(external.savingAmount || 0, local.savingAmount || 0)
  );
  return (
    isDateDifferent(external.endDate, local.endDate) ||
    isDateDifferent(external.startDate, local.startDate) ||
    isStringDifferent(external.missionName, local.missionName) ||
    isStringDifferent(external.missionRule || '', local.missionRule || '') ||
    isStringDifferent(
      external.missionIconId || '',
      local.missionIconId || ''
    ) ||
    isAmountDifferent(external.rewardAmount, local.rewardAmount) ||
    isAmountDifferent(external.savingAmount || 0, local.savingAmount || 0)
  );
};
