// @flow

import {useRef, useState, useMemo, useCallback} from 'react';
import {DAYS_RANGE} from '../utils/constants';
import {IFlexableDayPicker} from '../utils/interface';

const useController = ({
  onSelect,
  setIsVisible,
  initialNumber,
}: IFlexableDayPicker) => {
  const [selectedDay, setSelectedDay] = useState(initialNumber);
  const previousDay = useRef(selectedDay);

  // to select a new valuez
  const updateSelectedValue = useCallback((value: number) => {
    setSelectedDay(value);
  }, []);

  // used to handles the style for the selected
  const checkIsSelected = useCallback(
    (value: number): boolean => {
      return value === selectedDay;
    },
    [selectedDay]
  );

  const isSelectionComplete = selectedDay != null;

  // handle the select button
  const handleSelect = useCallback(() => {
    if (selectedDay == null) return;
    setIsVisible(false);
    previousDay.current = selectedDay;
    onSelect({selectedDay: selectedDay});
  }, [selectedDay]);

  // handle the cancel button

  const handleCancel = useCallback(() => {
    setSelectedDay(previousDay.current);
    setIsVisible(false);
  }, []);

  const daysList = useMemo(() => [...Array(DAYS_RANGE).keys()], []);

  return {
    daysList,
    updateSelectedValue,
    checkIsSelected,
    handleSelect,
    handleCancel,
    isSelectionComplete,
  };
};

export default useController;
