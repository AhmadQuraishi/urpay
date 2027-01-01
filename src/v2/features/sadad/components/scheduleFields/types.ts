import {SCHEDULE_FR, WEEK_DAYS} from './constants';

export type WeekDayT = (typeof WEEK_DAYS)[keyof typeof WEEK_DAYS];

export type FrequencyT = (typeof SCHEDULE_FR)[keyof typeof SCHEDULE_FR];

export type ScheduleFieldsT = {
  frequency: FrequencyT;
  executionDay?: string;
  executionDate?: Date | string;
  weekDay?: WeekDayT;
  startDate?: Date | string;
  endDate?: Date | string;
};

export type FrequencyAPIParamsT = {
  paymentFrequency: FrequencyT;
  executionDate?: string;
  startDate?: string;
  endDate?: string;
  executionDay?: number;
  weekDay?: WeekDayT;
  monthDay?: number;
};
