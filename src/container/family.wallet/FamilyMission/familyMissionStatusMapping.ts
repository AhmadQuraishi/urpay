import {AppStylesV2} from 'src/AppV2.style';
import {FamilyMission} from '../../../api/family.types';

export const familyMissionStatusMapping: Record<
  FamilyMission['missionStatus'],
  {title: string; bgColor: string; iconName: string; textColor: string}
> = {
  STARTED: {
    title: 'Ongoing.Status',
    bgColor: AppStylesV2.new_background_color_1,
    iconName: 'PlayCircle',
    textColor: AppStylesV2.new_text_color_1,
  },
  NOT_STARTED: {
    title: 'NotStarted.Status',
    bgColor: AppStylesV2.background_gray_10,
    iconName: 'ClockV2',
    textColor: AppStylesV2.content_paragraph,
  },
  ACHIEVED: {
    title: 'Completed.Status',
    bgColor: AppStylesV2.background_light_warning,
    iconName: 'Completed',
    textColor: AppStylesV2.content_warning,
  },
  REWARDED: {
    title: 'Rewarded.Status',
    bgColor: AppStylesV2.background_light_positive,
    iconName: 'Reward',
    textColor: AppStylesV2.content_positive,
  },
  REJECTED: {
    title: 'NotAchieved.Status',
    bgColor: AppStylesV2.background_light_negative,
    iconName: 'CloseCircle',
    textColor: AppStylesV2.content_negative,
  },
  NOT_ACHIEVED: {
    title: 'NotAchieved.Status',
    bgColor: AppStylesV2.background_light_negative,
    iconName: 'CloseCircle',
    textColor: AppStylesV2.content_negative,
  },
  REWARD_FAILED: {
    title: 'NotAchieved.Status',
    bgColor: AppStylesV2.background_light_negative,
    iconName: 'CloseCircle',
    textColor: AppStylesV2.content_negative,
  },
  REWARD_INITIATED: {
    title: 'NotAchieved.Status',
    bgColor: AppStylesV2.background_light_negative,
    iconName: 'CloseCircle',
    textColor: AppStylesV2.content_negative,
  },
};
