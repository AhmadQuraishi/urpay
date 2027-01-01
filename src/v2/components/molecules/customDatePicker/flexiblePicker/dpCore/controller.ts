// @flow

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import moment from 'moment';
import momentH from 'moment-hijri';
import {IFlexableDatePicker} from '../utils/interface';
import {DatePickerMode, DateTypes} from '../utils/enum';
import {YEARS_RANGE} from '../utils/constants';
import {DateFunctions} from '../utils/functions';

const useController = ({
  mode,
  withRange,
  minDate,
  initialEndDate,
  initialStartDate,
  isHijri,
  setIsVisible,
  onSelect,
  initialDate,
}: IFlexableDatePicker) => {
  // ─────────────────────────────────────────────────────
  // ⏳ Init
  const momentLib = useMemo(() => (isHijri ? momentH : moment), [isHijri]);
  const initial = momentLib(minDate ?? initialDate ?? initialEndDate ?? initialStartDate ?? Date.now()) ;

  const MIN_YEAR = isHijri ? 1304 : 1900; // or another fixed lower bound
  const MAX_YEAR = (isHijri ? momentH().iYear() : moment().year()) + 30;

  useEffect(() => {
    if(initialDate){
      handleDaySelect(initialDate);
      onSelect({startDate: initialDate});
    }
  }, []);
  
  const [currentMode, setCurrentMode] = useState(() =>
    mode === DatePickerMode.DAY_MONTH_YEAR ? DateTypes.DAYS : DateTypes.MONTHS
  );

  const [startDate, setStartDate] = useState<Date | undefined>(() => {
    if (withRange) return undefined;
    // initialStartDate/initialEndDate are the pickable bounds (e.g. a
    // MIN_DATE validation rule), not a pre-selected value — using them here
    // made tapping "Select" with no day chosen silently pick the min-date
    // bound instead of doing nothing
    return initialDate;
  });

  const [endDate, setEndDate] = useState<Date | undefined>(() => {
    if (withRange) return undefined;
    return initialEndDate;
  });

  const [rangeSelecting, setRangeSelecting] = useState(withRange);
  const [tempDate, setTempDate] = useState(initial.toDate());

  const [startYearIndex, setStartYearIndex] = useState(() => {
    const baseYear = isHijri
      ? momentH(tempDate).iYear()
      : moment(tempDate).year() - Math.floor(YEARS_RANGE / 2);
    return Math.max(MIN_YEAR, Math.min(baseYear, MAX_YEAR - YEARS_RANGE + 1));
  });

  const originalSelectionRef = useRef<{
    startDate?: Date;
    endDate?: Date;
  }>({});

  // ─────────────────────────────────────────────────────
  // 📅 Date Helpers
  const tempMoment = momentLib(tempDate);
  const currentYear = isHijri ? tempMoment.iYear() : tempMoment.year();
  const currentMonth = isHijri ? tempMoment.iMonth() : tempMoment.month();

  const days = useMemo(() => {
    return isHijri
      ? DateFunctions.getHijriDaysInMonth(tempDate)
      : DateFunctions.getDaysInMonth(currentYear, currentMonth);
  }, [tempDate, currentYear, currentMonth, isHijri]);

  const years = useMemo(() => {
    let clampedStart = Math.max(startYearIndex, MIN_YEAR);

    // Make sure we don't overflow MAX_YEAR
    if (clampedStart + YEARS_RANGE - 1 > MAX_YEAR) {
      clampedStart = MAX_YEAR - YEARS_RANGE + 1;
    }

    // Prevent underflow
    clampedStart = Math.max(MIN_YEAR, clampedStart);

    // Ensure we don’t exceed max year, even if fewer than 12 years remain
    return Array.from({length: YEARS_RANGE}, (_, i) => clampedStart + i).filter(
      (year) => year >= MIN_YEAR && year <= MAX_YEAR
    );
  }, [startYearIndex, isHijri, MIN_YEAR, MAX_YEAR]);

  // ─────────────────────────────────────────────────────
  // ✅ Selection State
  const isDateSelectionComplete = withRange
    ? !!startDate && !!endDate
    : !!startDate;

  const isUIReadyForSelection = (() => {
    if (mode === DatePickerMode.MONTH_YEAR)
      return currentMode === DateTypes.MONTHS;
    if (mode === DatePickerMode.DAY_MONTH_YEAR)
      return currentMode === DateTypes.DAYS && !!startDate;
    return false;
  })();

  const isSelectionComplete = isDateSelectionComplete && isUIReadyForSelection;

  // ─────────────────────────────────────────────────────
  // 📍 Calendar Handlers

  // 📍 Days Grid Selection Logic
  const handleDaySelect = useCallback(
    (day: Date) => {
      if (
        !day ||
        !DateFunctions.isWithinRange(day, initialStartDate, initialEndDate) ||
        (minDate && day < DateFunctions.startOfDay(minDate))
      )
        return;

      const tempYear = isHijri ? momentH(day).iYear() : moment(day).year();
      if (tempYear < MIN_YEAR || tempYear > MAX_YEAR) {
        return;
      }
      if (withRange) {
        if (rangeSelecting) {
          setStartDate(day);
          setEndDate(undefined);
          setRangeSelecting(false);
        } else {
          if (startDate && day.toDateString() === startDate.toDateString())
            return;

          if (day < (startDate ?? tempDate)) {
            setEndDate(startDate ?? tempDate);
            setStartDate(day);
          } else {
            setEndDate(day);
          }

          if (startDate?.toDateString() === day.toDateString()) return;
          setRangeSelecting(true);
        }
      } else {
        setStartDate(day);
      }

      setTempDate(day);
    },
    [
      withRange,
      rangeSelecting,
      startDate,
      tempDate,
      initialStartDate,
      initialEndDate,
      minDate,
    ]
  );

  // 📍 Months Grid Selection Logic
  const handleMonthSelect = useCallback(
    (month: number) => {
      const updated = isHijri
        ? momentH(tempDate).iMonth(month)
        : moment(tempDate).month(month);

      const newDate = updated.toDate();
      setTempDate(newDate);

      if (mode === DatePickerMode.MONTH_YEAR) {
        setStartDate(newDate);
      } else {
        setCurrentMode(DateTypes.DAYS);
      }
    },
    [isHijri, tempDate, mode]
  );

  // 📍Years Grid Selection Logic
  const handleYearSelect = useCallback(
    (year: number) => {
      const clampedYear = Math.min(Math.max(year, MIN_YEAR), MAX_YEAR);

      const updated = isHijri
        ? momentH(tempDate).iYear(clampedYear)
        : moment(tempDate).year(clampedYear);

      setTempDate(updated.toDate());
      setCurrentMode(DateTypes.MONTHS);
    },
    [isHijri, tempDate]
  );

  // 📍Handle Mode Change based on the currentMode
  const handleModeChange = () => {
    if (currentMode === DateTypes.DAYS) setCurrentMode(DateTypes.MONTHS);
    else if (currentMode === DateTypes.MONTHS) setCurrentMode(DateTypes.YEARS);
  };

  // 📍 Reset Current Mode
  const resetMode = useCallback(() => {
    setCurrentMode(
      mode === DatePickerMode.DAY_MONTH_YEAR ? DateTypes.DAYS : DateTypes.MONTHS
    );
  }, [mode]);

  // 📍 Next and Prev Buttons
  const handleNext = useCallback(() => {
    const updated = isHijri ? momentH(tempDate) : moment(tempDate);

    if (currentMode === DateTypes.DAYS) {
      isHijri ? updated.add(1, 'iMonth') : updated.add(1, 'month');
    } else if (currentMode === DateTypes.MONTHS) {
      isHijri ? updated.add(1, 'iYear') : updated.add(1, 'year');
    } else if (currentMode === DateTypes.YEARS) {
      setStartYearIndex((prev) => {
        const next = prev + YEARS_RANGE;
        return next <= MAX_YEAR ? next : prev;
      });
      return;
    }

    const newYear = isHijri ? updated.iYear() : updated.year();
    if (newYear <= MAX_YEAR) {
      setTempDate(updated.toDate());
    }
  }, [isHijri, tempDate, currentMode]);

  const handlePrev = useCallback(() => {
    const updated = isHijri ? momentH(tempDate) : moment(tempDate);

    if (currentMode === DateTypes.DAYS) {
      isHijri ? updated.subtract(1, 'iMonth') : updated.subtract(1, 'month');
    } else if (currentMode === DateTypes.MONTHS) {
      isHijri ? updated.subtract(1, 'iYear') : updated.subtract(1, 'year');
    } else if (currentMode === DateTypes.YEARS) {
      setStartYearIndex((prev) => {
        const next = prev - YEARS_RANGE;
        return next >= MIN_YEAR ? next : prev;
      });
      return;
    }

    const newYear = isHijri ? updated.iYear() : updated.year();
    if (newYear >= MIN_YEAR) {
      setTempDate(updated.toDate());
    }
  }, [isHijri, tempDate, currentMode]);

  // ─────────────────────────────────────────────────────
  // 🎯 Select / Cancel

  const handleSelect = useCallback(() => {
    originalSelectionRef.current = {startDate, endDate};

    if (withRange && startDate && endDate) {
      onSelect({startDate, endDate});
    } else if (startDate) {
      onSelect({startDate});
    }

    setIsVisible(false);
    resetMode();
  }, [startDate, endDate, withRange, onSelect, setIsVisible]);

  const handleCancel = useCallback(() => {
    setRangeSelecting(withRange);
    const restoredStartDate = originalSelectionRef.current?.startDate;
    const restoredEndDate = originalSelectionRef.current?.endDate;

    setStartDate(restoredStartDate);
    setEndDate(restoredEndDate);
    setRangeSelecting(withRange);
    resetMode();
    setIsVisible(false);
  }, [
    initialStartDate,
    initialEndDate,
    withRange,
    setStartDate,
    setEndDate,
    setIsVisible,
  ]);

  // ─────────────────────────────────────────────────────
  // 🧪 Utilities

  const isInRange = (day: Date) =>
    withRange && startDate && endDate && day >= startDate && day <= endDate;

  const isCurrentMonth = (day: Date) => {
    const d = isHijri ? momentH(day) : moment(day);
    return (
      (isHijri ? d.iYear() : d.year()) === currentYear &&
      (isHijri ? d.iMonth() : d.month()) === currentMonth
    );
  };

  // ─────────────────────────────────────────────────────
  // 📦 Return

  return {
    currentMode,
    startDate,
    endDate,
    tempDate,
    days,
    years,
    currentMonth,
    rangeSelecting,
    isSelectionComplete,
    handleDaySelect,
    handleMonthSelect,
    handleYearSelect,
    handleSelect,
    handleCancel,
    isInRange,
    isCurrentMonth,
    handleModeChange,
    handleNext,
    handlePrev,
  };
};

export default useController;

 