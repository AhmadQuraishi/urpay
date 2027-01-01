import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const style = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    mainContainer: {
      marginBottom: 8,
      paddingVertical: 0,
      paddingHorizontal: 10,
      height: 120,
    },
    contentContainer: {
      flexDirection: 'row',
      flex: 1,
      alignItems: 'center',
    },
    image: {
      height: '100%',
      width: 100,
      borderTopLeftRadius: 16,
      borderBottomLeftRadius: 16,
    },
    rightContentContainer: { flex: 1, marginLeft: 8, paddingVertical: 11 },
    nameRowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingBottom: 10,
      flex: 1,
    },
    nameContainer: {
      flex: 1,
      marginRight: 8,
      alignItems: 'flex-start',
    },
    selectedIndicator: {
      width: 22,
      height: 22,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkMark: {
      width: 8,
      height: 14,
      borderRightWidth: 2.5,
      borderBottomWidth: 2.5,
      borderColor: AppStylesV2.primary,
      transform: [{ rotate: '45deg' }],
    },
    voucherContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingVertical: 6,
      paddingHorizontal: 12,
      marginRight: 12,
      borderRadius: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    voucherTextContainer: {
      flex: 1,
    },
    rowContainer: { flexDirection: 'row', alignItems: 'center' },
  });

export default style;