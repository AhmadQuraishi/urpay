import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    cardStyle: {
      paddingVertical: 24,
      alignItems: 'center',
      gap: 4,
      marginHorizontal:16
    },
    warningStyle: {
      flexDirection: 'row',
      gap: 4,
      color: AppStylesV2.content_secondary,
    },
  });

export default styles;
