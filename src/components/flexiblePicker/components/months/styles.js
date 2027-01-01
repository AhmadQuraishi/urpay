import {StyleSheet} from 'react-native';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) => {
  const witdh = getScreenWidth();
  const totalHorizontalPadding = 16 * 7;
  const cellWidth = (witdh - totalHorizontalPadding) / 3;

  return StyleSheet.create({
    monthGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      rowGap: 12,
      columnGap: 16,
    },
    monthCell: {
      width: cellWidth,
      minHeight: 50,
      justifyContent: 'center',
      borderRadius: 25,
      paddingVertical: 10,
    },
    selectedMonthCell: {
      backgroundColor: AppStylesV2.content_action,
    },
    selectedMonthText: {
      color: AppStylesV2.content_inverted,
    },
    disabledMonthText: {
      color: AppStylesV2.content_disabled,
    },
  });
};

export default styles;
