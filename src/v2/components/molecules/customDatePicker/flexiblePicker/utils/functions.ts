// @flow

import {t} from 'i18next';
import moment from 'moment';
import momentH from 'moment-hijri';
import {DatePickerMode} from './enum';
import i18n from 'src/i18next/i18n';

export class DateFunctions {
  static isSameDay = (d1: Date, d2: Date) =>
    d1 &&
    d2 &&
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  static getDaysInMonth = (year: number, month: number) => {
    const days: Date[] = [];
    const date = new Date(year, month, 1);

    // Add days from previous month
    const prevMonth = new Date(year, month, 0); // this gives me the value of the last day of the previous month
    const startDay = date.getDay(); // 0-6

    for (let i = startDay - 1; i >= 0; i--) {
      // loop so I can get all days till the start day (Sunday)
      days.push(
        new Date(
          prevMonth.getFullYear(),
          prevMonth.getMonth(),
          prevMonth.getDate() - i
        )
      );
    }

    // Fill remaining days until we have 42 (6 rows)
    while (days.length < 42) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }

    return days;
  };

  static getHijriDaysInMonth = (date: Date): Date[] => {
    const hijriDate = momentH(date);
    const startOfHijriMonth = hijriDate.clone().startOf('iMonth');
    const days: Date[] = [];

    const firstWeekday = startOfHijriMonth.day(); // 0 = Sunday
    const daysInCurrentMonth = startOfHijriMonth
      .clone()
      .endOf('iMonth')
      .iDate();

    // --- Add days from previous Hijri month ---
    for (let i = firstWeekday - 1; i >= 0; i--) {
      const prevDay = startOfHijriMonth.clone().subtract(i + 1, 'days');
      days.push(prevDay.toDate());
    }

    // --- Add current month days ---
    for (let i = 1; i <= daysInCurrentMonth; i++) {
      const currentHijri = startOfHijriMonth.clone().iDate(i);
      days.push(currentHijri.toDate());
    }

    // --- Fill until total is 42 days ---
    let lastDay = momentH(days[days.length - 1]);
    while (days.length < 42) {
      lastDay = lastDay.clone().add(1, 'days');
      days.push(lastDay.toDate());
    }

    return days;
  };

  static isWithinRange = (
    date: Date,
    startDate: Date | undefined,
    endDate: Date | undefined
  ) => {
    const afterStart = startDate ? date >= this.startOfDay(startDate) : true;
    const beforeEnd = endDate ? date <= this.startOfDay(endDate) : true;
    return afterStart && beforeEnd;
  };

  static startOfDay = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate());

  // format the Month Year for hijri and gregorian
  static formatMonthYear(date: Date | undefined, isHijri?: boolean) {
    if (date === undefined) {
      return;
    }
    if (isHijri) {
      const lang = i18n.language === 'ar' ? 'ar' : 'en';
      return momentH(date).locale(lang).format('iYYYY/iMMMM');
    }

    const monthNumber = date.getMonth() + 1;
    const monthName = t(`musand.months.${monthNumber}`);
    const year = date.getFullYear();

    return `${year}/${monthName}`;
  }

  // this one handles the time different for all cases since we are only dealing with days
  static toUtcMidnight = (date: Date | undefined) => {
    if (date)
      return new Date(
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0)
      );
  };

  // handles all of the Formats
  static formatDates(
    mode: DatePickerMode,
    isHijri: boolean,
    startDate?: Date,
    endDate?: Date,
    format: string = 'DD/MM/YYYY'
  ) {
    let result: {
      startDate?: Date | undefined;
      endDate?: Date | undefined;
      startDateFormatted?: string | undefined;
      endDateFormatted?: string | undefined;
    } = {};

    if (isHijri) {
      if (startDate) {
        const hijriStart = momentH(startDate);
        result.startDate = hijriStart.toDate();
        result.startDateFormatted = hijriStart.locale('en').format('iDD/iMM/iYYYY');
      }
      if (endDate) {
        const hijriEnd = momentH(endDate);
        result.endDate = hijriEnd.toDate();
        result.endDateFormatted = hijriEnd.locale('en').format('iDD/iMM/iYYYY');
      }
    } else {
      if (startDate) {
        const normalized = this.toUtcMidnight(startDate)!;
        result.startDate = normalized;
        result.startDateFormatted = moment(normalized).locale('en').format(format);
      }
      if (endDate) {
        const normalized = this.toUtcMidnight(endDate)!;
        result.endDate = normalized;
        result.endDateFormatted = moment(normalized).locale('en').format(format);
      }
    }

    if (mode === DatePickerMode.MONTH_YEAR) {
      if (format && format !== 'DD/MM/YYYY') {
        // Use the custom format provided (e.g. 'MM/YY')
        if (result.startDate) {
          result.startDateFormatted = isHijri
            ? momentH(result.startDate).locale('en').format(format)
            : moment(result.startDate).locale('en').format(format);
        }
        if (result.endDate) {
          result.endDateFormatted = isHijri
            ? momentH(result.endDate).locale('en').format(format)
            : moment(result.endDate).locale('en').format(format);
        }
      } else {
        result.startDateFormatted = this.formatMonthYear(
          result.startDate,
          isHijri
        );
        result.endDateFormatted = this.formatMonthYear(result.endDate, isHijri);
      }
    }

    return result;
  }

  // these functions are made to be used in the whole system. !!
  static getHijriYear = (date: Date): number => {
    return momentH(date).iYear();
  };

  static getHijriMonth = (date: Date): number => {
    return momentH(date).iMonth();
  };

  static getHijriDay = (date: Date): number => {
    return momentH(date).iDate();
  };
}
