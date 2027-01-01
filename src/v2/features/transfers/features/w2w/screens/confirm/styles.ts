import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    beneficiaryContainer: {
      paddingTop: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      paddingVertical: AppStylesV2.page_padding,
    },
    header: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    infoCard: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      padding: AppStylesV2.page_padding,
    },
    infoContent: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    infoIcon: {
      marginTop: 2,
      marginEnd: 8,
    },
    infoText: {
      flex: 1,
      lineHeight: 20,
    },
    cellContentStyle: {paddingHorizontal:0, paddingStart:16 , paddingEnd: 4},
    amountCell: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      maxHeight: 25,
      gap: 2
    }
  });

export default styles;

