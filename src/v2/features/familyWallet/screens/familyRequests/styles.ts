import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    rejectOptionsContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    rejectOption: {
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,
    },
    rejectOptionSelected: {
      borderBottomColor: AppStylesV2.primary,
    },
    rejectInputWrapper: {
      marginTop: 12,
    },
  });

export default styles;
