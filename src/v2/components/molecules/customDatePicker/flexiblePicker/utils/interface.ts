// @flow

import {DatePickerMode} from './enum';

export interface IFlexableDatePicker {
  withRange: boolean;
  isVisible: boolean;
  isHijri: boolean;
  mode: DatePickerMode;
  minDate?: Date | undefined;
  initialStartDate?: Date | undefined;
  initialEndDate?: Date | undefined;
  initialDate?: Date | undefined;
  initialNumber?: number;
  format?: string;
  onSelect: IFlexablePickerOnClick;
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface IFlexableDayPicker {
  isVisible: boolean;
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
  initialNumber?: number;
  onSelect: IFlexablePickerOnClick;
}

export interface IFlexablePickerOnClick {
  (params: {
    selectedDay?: number;
    startDate?: Date;
    endDate?: Date;
    startDateFormatted?: string;
    endDateFormatted?: string;
    format?: string;
  }): void;
}

 