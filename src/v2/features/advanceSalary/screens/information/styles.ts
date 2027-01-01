import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    section: {
      marginTop: 16,
      borderRadius: 14,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: AppStylesV2.background_light,
    },
    salaryRow: {
      marginTop: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },
    salaryInput: {
      flex: 1,
      paddingVertical: 0,
      marginRight: 6,
      fontSize: 16,
      fontFamily: 'SF Pro',
      fontWeight: '500',
    },
    purposeTitle: {
      marginTop: 24,
      marginBottom: 14,
    },
    optionCard: {
      borderRadius: 14,
      paddingHorizontal: 12,
      paddingVertical: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    optionCardSpace: {
      marginBottom: 10,
    },
  });

export default styles;
