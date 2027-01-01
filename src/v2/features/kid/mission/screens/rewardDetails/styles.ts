import {Dimensions, StyleSheet} from 'react-native';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';

const width = getScreenWidth();

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    section: {
      padding: 16,
      borderRadius: 16,
    },
    voucherImage: {
      width: width - 32,
      height: (width - 32) * 0.56,
      borderRadius: 12,
      marginBottom: 16,
    },
    rewardRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rewardInfo: {
      marginLeft: 8,
    },
    trophyImage: {
      width: 32,
      height: 32,
      marginRight: 8,
    },
    rewardLabel: {
      marginBottom: 2,
    },
    divider: {
      height: 1,
      backgroundColor: AppStylesV2.background_dark_10,
      marginVertical: 12,
    },
    voucherRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    voucherLabel: {
      marginBottom: 4,
    },
    dateRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 12,
    },
  });

export default styles;
