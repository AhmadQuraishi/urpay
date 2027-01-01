import moment from 'moment-hijri';
import i18n from 'src/i18next/i18n';

/**
 * Date Utility Functions
 * Centralized date formatting and manipulation utilities
 */

// ==================== Basic Date Formatting ====================

/**
 * Formats a date in DD.MM.YYYY or Hijri format
 * @param date - Date string or Date object
 * @param isHijri - Whether to format as Hijri date
 * @returns Formatted date string (DD.MM.YYYY or iDD.iMM.iYYYY)
 * @example
 * dateFormatter('2025-11-05', false) → "05.11.2025"
 * dateFormatter('2025-11-05', true) → "10.05.1447" (Hijri)
 */
export const dateFormatter = (
  date: string | Date,
  isHijri: boolean = false,
  format: string = isHijri ? 'iDD.iMM.iYYYY' : 'DD.MM.YYYY'
): string => {
  if (!date) return '';

  try {
    return moment(date).locale('en').format(format);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Formats a date for server/API requests
 * @param date - Date string or Date object
 * @param isHijri - Whether to format as Hijri date
 * @returns Server-formatted date string (YYYY-MM-DD or iYYYY-iMM-iDD)
 * @example
 * dateServerFormat(new Date(), false) → "2025-11-05"
 * dateServerFormat(new Date(), true) → "1447-05-10" (Hijri)
 */
export const dateServerFormat = (
  date: Date | moment.Moment | string,
  isHijri: boolean = false
): string => {
  if (!date) return '';

  try {
    const momentDate = moment(date).locale('en');
    return isHijri
      ? momentDate.format('iYYYY-iMM-iDD')
      : momentDate.format('YYYY-MM-DD');
  } catch (error) {
    console.error('Error formatting date for server:', error);
    return '';
  }
};

/**
 * Formats a date-time for the DATE_TIME param sent with OTP generate/validate
 * requests (e.g. v1/otp/generate)
 * @param date - Date string or Date object
 * @returns Server-formatted date-time string (YYYY-MM-DD HH:mm:ss)
 * @example
 * dateTimeServerFormat(new Date()) → "2026-09-27 04:15:52"
 */
export const dateTimeServerFormat = (
  date: Date | moment.Moment | string = new Date()
): string => {
  if (!date) return '';

  try {
    return moment(date).locale('en').format('YYYY-MM-DD HH:mm:ss');
  } catch (error) {
    console.error('Error formatting date-time for server:', error);
    return '';
  }
};

/**
 * Parses a date string with a specific format
 * @param date - Date string
 * @param format - Format pattern (e.g., 'YYYY-MM-DD', 'DD/MM/YYYY')
 * @returns Moment object
 * @example
 * parseDateWithFormat('05/11/2025', 'DD/MM/YYYY') → moment object
 */
export const parseDateWithFormat = (
  date: string,
  format: string
): moment.Moment => {
  return moment(date, format).locale('en');
};

// ==================== Advanced Date Formatting ====================

/**
 * Formats a date relative to current locale (DD/MM/YYYY for en, YYYY/MM/DD for ar)
 * @param date - Date string or Date object
 * @param withTime - Include time in the format
 * @param withDot - Use dots instead of slashes
 * @returns Formatted date string
 */
export const formatDateLocalized = (
  date: string | Date,
  withTime: boolean = false,
  withDot: boolean = false
): string => {
  if (!date) return '';

  try {
    const currentLang = "en";
    const separator = withDot ? '.' : '/';

    if (currentLang === 'ar') {
      const format = withTime
        ? `YYYY${separator}MM${separator}DD hh:mm A`
        : `YYYY${separator}MM${separator}DD`;
      return moment(date).locale('en').format(format);
    } else {
      const format = withTime
        ? `DD${separator}MM${separator}YYYY hh:mm A`
        : `DD${separator}MM${separator}YYYY`;
      return moment(date).locale('en').format(format);
    }
  } catch (error) {
    console.error('Error formatting date localized:', error);
    return '';
  }
};

/**
 * Formats a date relative to today (Today, Yesterday, Tomorrow, etc.)
 * @param date - Date string or Date object
 * @returns Relative date string
 */
export const formatDateRelative = (date: string | Date): string => {
  if (!date) return '';

  try {
    moment.locale("en");
    const momentDate = moment(date);
    const currentDate = moment();

    return moment(momentDate).calendar(null, {
      lastDay: `[${i18n.t('general.yesterday')}]`,
      sameDay: 'h:mm a',
      nextDay: `[${i18n.t('general.tomorrow')}]`,
      sameWeek: 'DDDD',
      lastWeek: 'MMM D',
      sameYear: 'MMM D',
      sameMonth: 'MMM D',
      lastMonth: 'MMM D',
      sameElse: momentDate.isSame(currentDate, 'year')
        ? 'MMM D'
        : 'MMM D, YYYY',
    });
  } catch (error) {
    console.error('Error formatting relative date:', error);
    return '';
  }
};

/**
 * Formats a date as "time ago" (e.g., "5 minutes ago")
 * Uses the current i18n locale for language
 * @param date - Date string or Date object
 * @returns Human-readable relative time string
 */
export const formatTimeAgo = (date: string | Date): string => {
  if (!date) return '';

  try {
    moment.locale("en");
    return moment(date).fromNow();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error formatting time ago:', error);
    return '';
  }
};

/**
 * Formats a date as a time indicator when less than a day old (e.g. "3 hours ago"),
 * otherwise falls back to a full date.
 * @param date - Date string or Date object
 * @param dateFormat - Date format to use when the date is a day or older (default DD.MM.YYYY)
 * @returns "3 hours ago" when under 24 hours, otherwise the formatted date
 */
export const formatTimeAgoOrDate = (
  date: string | Date,
  dateFormat: string = 'DD.MM.YYYY'
): string => {
  if (!date) return '';

  try {
    const momentDate = moment(date);
    if (!momentDate.isValid()) return '';

    const diffHours = moment().diff(momentDate, 'hours');
    if (diffHours >= 0 && diffHours < 24) {
      console.log('tamimi==>Date is less than 24 hours old, using relative time.',momentDate.fromNow());
      return momentDate.locale("en").fromNow();
    }

    return momentDate.locale("en").format(dateFormat);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error formatting time ago or date:', error);
    return '';
  }
};

/**
 * Get the difference in days between two dates
 * @param startDate - Start date
 * @param endDate - End date (defaults to now)
 * @returns Number of days difference
 */
export const getDateDifferenceInDays = (
  startDate: string | Date,
  endDate: string | Date = new Date()
): number => {
  try {
    // Helper function to parse date with multiple formats
    const parseDate = (date: string | Date) => {
      if (date instanceof Date) {
        return moment(date);
      }
      // Try parsing with multiple formats: YYYY-MM-DD, DD.MM.YYYY
      return moment(date, ['YYYY-MM-DD', 'DD.MM.YYYY'], true);
    };

    const start = parseDate(startDate).startOf('day');
    const end = parseDate(endDate).startOf('day');

    // Check if dates are valid
    if (!start.isValid() || !end.isValid()) {
      console.error('Invalid date format');
      return 0;
    }

    return end.diff(start, 'days');
  } catch (error) {
    console.error('Error calculating date difference:', error);
    return 0;
  }
};

/**
 * Check if a date is in the past
 * @param date - Date to check
 * @returns True if date is in the past
 */
export const isDateInPast = (date: string | Date): boolean => {
  try {
    return moment(date).isBefore(moment());
  } catch (error) {
    console.error('Error checking if date is in past:', error);
    return false;
  }
};

/**
 * Check if a date is in the future
 * @param date - Date to check
 * @returns True if date is in the future
 */
export const isDateInFuture = (date: string | Date): boolean => {
  try {
    return moment(date).isAfter(moment());
  } catch (error) {
    console.error('Error checking if date is in future:', error);
    return false;
  }
};

/**
 * Add days to a date
 * @param date - Base date
 * @param days - Number of days to add
 * @returns New date
 */
export const addDays = (date: string | Date, days: number): Date => {
  try {
    return moment(date).add(days, 'days').toDate();
  } catch (error) {
    console.error('Error adding days to date:', error);
    return new Date();
  }
};

// ==================== Native Date Helpers (no moment) ====================

const MS_PER_DAY = 86_400_000;

const toDate = (value: string | Date): Date =>
  value instanceof Date ? value : new Date(value);

/**
 * Calculates progress ratio between a start and end date relative to now.
 * @returns A number between 0 and 1
 */
export const getDateProgress = (
  startDate: string | Date,
  endDate: string | Date
): number => {
  const start = toDate(startDate).getTime();
  const end = toDate(endDate).getTime();
  const now = Date.now();
  if (now <= start) return 0;
  if (now >= end) return 1;
  const total = end - start || MS_PER_DAY;
  return Math.min((now - start) / total, 1);
};

/**
 * Returns the number of full days remaining until the given date (minimum 0).
 */
export const getDaysLeft = (endDate: string | Date): number => {
  const end = toDate(endDate).getTime();
  const days = Math.ceil((end - Date.now()) / MS_PER_DAY);
  return Math.max(days, 0);
};

/**
 * Formats a date as MM/DD/YYYY using native Date.
 */
export const formatDateSlash = (date: string | Date): string => {
  const d = toDate(date);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};

/**
 * Formats a date as DD.MM.YYYY at hh:mm AM/PM using native Date.
 */
export const formatDateTimeWithDot = (date: string | Date): string => {
  const d = toDate(date);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${dd}.${mm}.${yyyy} at ${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
};

/**
 * Checks whether two dates fall on the same calendar day.
 */
export const isSameDay = (
  date1: string | Date,
  date2: string | Date = new Date()
): boolean => {
  const a = toDate(date1);
  const b = toDate(date2);
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
};
