import {StyleSheet} from 'react-native';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

const styles = (AppStylesV2) => {
  const witdh = getScreenWidth();
  const totalHorizontalPadding = 16 * 7;
  const cellWidth = (witdh - totalHorizontalPadding) / 3;

  return StyleSheet.create({
    yearGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      rowGap: 12,
      columnGap: 16,
    },
    yearCell: {
      width: cellWidth,
      height: 50,
      justifyContent: 'center',
      borderRadius: 25,
      padding: 10,
    },
    selectedYearCell: {
      backgroundColor: AppStylesV2.content_action,
    },
    selectedYearText: {
      color: AppStylesV2.content_inverted,
      fontWeight: '700',
    },
    disabledYearText: {
      color: AppStylesV2.content_disabled,
    },
  });
};

export default styles;
