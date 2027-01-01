import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    headerYearText: {
      fontSize: 20,
      fontWeight: '700',
      color: AppStylesV2.content_heading,
    },
    headerMonthText: {
      fontSize: 20,
      fontWeight: '700',
    },
  });

export default styles;
