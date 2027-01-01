import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    text2Container: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      paddingHorizontal: 16,
    },
    underlineText: {
      textDecorationLine: 'underline',
    },
    link: {
      marginTop: 0,
    },
    hotlineList: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      alignSelf: 'stretch',
      gap: 16,
      marginTop: 16,
    },
    hotlineRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    hotlineButton: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      minHeight: 0,
    },
    bulletDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: appStylesV2.content_body,
    },
  });
