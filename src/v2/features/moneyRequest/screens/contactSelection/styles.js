import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    sectionHeaderColor: AppStylesV2.content_paragraph,
    sectionHeader: {
      marginVertical: 16,
    },
    unsavedIconColor: AppStylesV2.primary,
    headerViewContainer: {
      alignSelf: 'flex-end',
    },
  });

export default styles;
