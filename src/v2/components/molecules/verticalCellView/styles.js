import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4,
    },
    textContainer: {
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
    },
    amountStyle: {
      color: AppStylesV2.content_heading,
    },
  });

export default style;
