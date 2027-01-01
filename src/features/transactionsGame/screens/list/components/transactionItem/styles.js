import {StyleSheet} from 'react-native';
import languageUtil from 'src/util/languageUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_light,
      flexDirection: 'row',
      borderRadius: AppStylesV2.border_radius,
      marginBottom: 12,
      padding: AppStylesV2.page_padding,
      alignItems: 'center',
      columnGap: 10,
      ...AppStylesV2.shadow(),
    },
    info: {
      flexShrink: 1,
      flexGrow: 1,
      rowGap: 2,
    },
    amount: {
      alignItems: 'flex-start',
      alignSelf: 'flex-start',
    },
    statusBtn: {
      flexDirection: 'row',
      borderRadius: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light_positive,
      paddingHorizontal: 8,
      paddingVertical: 6,
      justifyContent: 'center',
      alignItems: 'center',
    },
    statusView: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 2,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: AppStylesV2.page_padding,
    },
    rewardWon: {
      flexDirection: languageUtil.isRTL() ? 'row-reverse' : 'row',
    },
  });

export default styles;
