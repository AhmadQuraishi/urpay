import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    container: {
    position:"absolute",
    end:20,
    top:0

    },
    content: {
      zIndex: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 2,
      width: 110,
      paddingTop: 2,
    },

    backgroundImage: {
      position: 'absolute',
      alignSelf: 'center',
      top: 0,
    },
  });
