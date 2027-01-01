import React, {memo} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import TextV2 from 'src/components/TextV2';
import momentH from 'moment-hijri';

const YearsGrid = ({
  years,
  tempDate,
  handleYearSelect,
  initialStartDate,
  initialEndDate,
  isHijri,
}) => {
  const style = useStyle(styles);
  const currentYear = isHijri
    ? momentH(tempDate).iYear()
    : tempDate.getFullYear();

  return (
    <View style={style.yearGrid}>
      {years.map((y) => {
        const selected = y === currentYear;
        const isDisabled =
          (initialStartDate &&
            y <
              (isHijri
                ? momentH(initialStartDate).iYear()
                : initialStartDate.getFullYear())) ||
          (initialEndDate &&
            y >
              (isHijri
                ? momentH(initialEndDate).iYear()
                : initialEndDate.getFullYear()));

        return (
          <TouchableOpacity
            key={y}
            disabled={isDisabled}
            style={[style.yearCell, selected && style.selectedYearCell]}
            onPress={() => handleYearSelect(y)}>
            <TextV2
              size="16"
              numberOfLines={2}
              align="center"
              style={[
                selected && style.selectedYearText,
                isDisabled && style.disabledYearText,
              ]}>
              {y}
            </TextV2>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default memo(YearsGrid);
