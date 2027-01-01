import React, {memo} from 'react';
import {I18nManager, View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {DateTypes} from '../../utils/enum';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {t} from 'i18next';
import TextV2 from 'src/components/TextV2';
import {DateFunctions} from '../../utils/functions';

const HeaderLeftSide = ({
  handleModeChange,
  tempDate,
  currentMode,
  currentMonth,
  yearRange,
  isHijri,
}) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <TouchableOpacity onPress={handleModeChange}>
      <View style={style.container}>
        {currentMode === DateTypes.DAYS && (
          <TextV2 style={style.headerMonthText}>
            {isHijri
              ? t(`UrDates.Hijri.Label${currentMonth + 1}`)
              : t(`UrDates.Month.Label${currentMonth + 1}`)}
          </TextV2>
        )}

        {currentMode === DateTypes.YEARS && (
          <TextV2 style={style.headerMonthText}>{yearRange}</TextV2>
        )}

        {currentMode !== DateTypes.YEARS && (
          <TextV2 style={style.headerYearText}>
            {isHijri
              ? DateFunctions.getHijriYear(tempDate)
              : tempDate.getFullYear()}
          </TextV2>
        )}

        <IconsV2
          name={I18nManager.isRTL ? 'ArrowLeft2' : 'ArrowRight2'}
          fill={AppStylesV2.border_dark}
          height={16}
          width={16}
        />
      </View>
    </TouchableOpacity>
  );
};

export default memo(HeaderLeftSide);
