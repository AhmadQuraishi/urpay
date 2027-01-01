import { StyleSheet } from 'react-native';
import { AppStylesV2 } from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    containerStyle: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      direction: 'ltr',
    },
    keyboardButton: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    columnWrapper: {
      marginTop: 32,
    },
    iconColor: appStylesV2.content_heading,
  });
