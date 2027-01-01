import type {FrequencyT} from './types';
import type {WeekDayT} from './types';

export const SCHEDULE_FR = {
  ONCE: 'ONCE',
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  BIWEEKLY: 'BIWEEKLY',
  MONTHLY: 'MONTHLY',
} as const;

export const WEEK_DAYS = {
  SUNDAY: 'SUNDAY',
  MONDAY: 'MONDAY',
  TUESDAY: 'TUESDAY',
  WEDNESDAY: 'WEDNESDAY',
  THURSDAY: 'THURSDAY',
  FRIDAY: 'FRIDAY',
} as const;

export const FREQUENCY_LABEL: {[key in FrequencyT]: string} = {
  [SCHEDULE_FR.ONCE]: 'SdadBill.Fequancy.Opion1',
  [SCHEDULE_FR.DAILY]: 'Daily',
  [SCHEDULE_FR.WEEKLY]: 'Weekly',
  [SCHEDULE_FR.BIWEEKLY]: 'Biweekly',
  [SCHEDULE_FR.MONTHLY]: 'SdadBill.Fequancy.Opion2',
  [SCHEDULE_FR.MONTHLY]: 'SdadBill.Fequancy.Opion2',
};

export const WEEK_DAY_LABEL: {[key in WeekDayT]: string} = {
  [WEEK_DAYS.SUNDAY]: 'SUNDAY',
  [WEEK_DAYS.MONDAY]: 'MONDAY',
  [WEEK_DAYS.TUESDAY]: 'TUESDAY',
  [WEEK_DAYS.WEDNESDAY]: 'WEDNESDAY',
  [WEEK_DAYS.THURSDAY]: 'THURSDAY',
  [WEEK_DAYS.FRIDAY]: 'FRIDAY',
} as const;
