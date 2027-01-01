import React, {memo} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {MONTH_NAMES} from '../../utils/constants';
import TextV2 from 'src/components/TextV2';
import {t} from 'i18next';
import momentH from 'moment-hijri';

const MonthsGrid = ({
  tempDate,
  handleMonthSelect,
  initialStartDate,
  initialEndDate,
  isHijri,
}) => {
  const style = useStyle(styles);
  const currentYear = isHijri
    ? momentH(tempDate).iYear()
    : tempDate.getFullYear();

  return (
    <View style={style.monthGrid}>
      {MONTH_NAMES.map((month, idx) => {
        const selected =
          idx === (isHijri ? momentH(tempDate).iMonth() : tempDate.getMonth());
        const thisMonthDate = isHijri
          ? momentH(`${currentYear}/${idx + 1}/1`, 'iYYYY/iM/iD').toDate()
          : new Date(currentYear, idx, 1);

        const isDisabled =
          (initialStartDate &&
            thisMonthDate <
              new Date(
                initialStartDate.getFullYear(),
                initialStartDate.getMonth(),
                1
              )) ||
          (initialEndDate &&
            thisMonthDate >
              new Date(
                initialEndDate.getFullYear(),
                initialEndDate.getMonth(),
                1
              ));

        return (
          <TouchableOpacity
            key={month}
            disabled={isDisabled}
            style={[style.monthCell, selected && style.selectedMonthCell]}
            onPress={() => !isDisabled && handleMonthSelect(idx)}>
            <TextV2
              size="14"
              numberOfLines={2}
              align="center"
              style={[
                selected && style.selectedMonthText,
                isDisabled && style.disabledMonthText,
              ]}>
              {isHijri
                ? t(`UrDates.Hijri.Label${month}`)
                : t(`UrDates.Month.Label${month}`)}
            </TextV2>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default memo(MonthsGrid);
