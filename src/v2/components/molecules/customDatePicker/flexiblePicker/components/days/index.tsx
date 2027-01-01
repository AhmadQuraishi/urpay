import React, {memo, useCallback} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import styles from './styles';
import {WEEK_DAYS} from '../../utils/constants';
import {useStyle} from 'src/Theme/useStyle';
import {t} from 'i18next';
import TextV2 from 'src/components/TextV2';
import {DateFunctions} from '../../utils/functions';
import momentH from 'moment-hijri';

const DaysGrid = ({
  days,
  startDate,
  endDate,
  handleDaySelect,
  isInRange,
  isCurrentMonth,
  rangeSelecting,
  minDate,
  initialStartDate,
  initialEndDate,
  isHijri = false,
}) => {
  const style = useStyle(styles);

  const renderDays = useCallback((): React.JSX.Element[] => {
    return WEEK_DAYS.map((d) => (
      <TextV2
        key={d}
        align="center"
        weight="bold"
        size="14"
        style={style.weekDayText}>
        {t(`UrDates.Days.Label${d}`)}
      </TextV2>
    ));
  }, [t]);
  return (
    <>
      <View style={style.weekDaysRow}>{renderDays()}</View>

      <View style={style.daysGrid}>
        {days.map((day, i) => {
          const selected =
            DateFunctions.isSameDay(day, startDate) ||
            DateFunctions.isSameDay(day, endDate);

          const today = DateFunctions.isSameDay(day, new Date());
          const inRange = isInRange(day);
          const current = isCurrentMonth(day);
          const isFirst = DateFunctions.isSameDay(day, startDate);
          const isLast = DateFunctions.isSameDay(day, endDate);

          const isDisabled =
            (minDate && day < DateFunctions.startOfDay(minDate)) ||
            (initialStartDate &&
              day < DateFunctions.startOfDay(initialStartDate)) ||
            (initialEndDate && day > DateFunctions.startOfDay(initialEndDate));

          return (
            <View key={i} style={style.cellContainer}>
              {(isFirst || isLast) && rangeSelecting && (
                <View
                  style={[
                    style.cellContainer,
                    isFirst ? style.startDateContainer : style.endDateContainer,
                  ]}
                />
              )}
              <TouchableOpacity
                disabled={isDisabled}
                style={[
                  style.dayCell,
                  inRange && style.rangeDayCell,
                  today && style.todayCell,
                  selected && style.selectedDayCell,
                  isFirst && style.startDateCell,
                  isLast && style.endDateCell,
                  isDisabled && style.disabledCell,
                ]}
                onPress={() => handleDaySelect(day)}>
                <TextV2
                  style={[
                    style.dayText,
                    !current && style.notInRange,
                    today && style.todayText,
                    inRange && style.rangeDayText,
                    selected && style.selectedDayText,
                    isDisabled && style.notInRange,
                  ]}>
                  {isHijri ? momentH(day).iDate() : day.getDate()}
                </TextV2>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </>
  );
};

export default memo(DaysGrid);
