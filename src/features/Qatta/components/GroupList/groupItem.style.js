import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      marginBottom: 8,
      alignItems: 'center',
    },
    content: {
      flex: 1,
      marginHorizontal: 16,
    },
    tail: {
      alignItems: 'flex-end',
    },
    svgIconContainer: {
      height: 42,
      width: 42,
      borderRadius: 42,
      alignItems: 'center',
      justifyContent: 'center',
    },
    status: {
      bottom: 0,
      right: 0,
      position: 'absolute',
      width: 14,
      height: 14,
      borderRadius: 7,
      borderWidth: 2,
      borderColor: AppStylesV2.border_light_accent,
      zIndex: 1000,
    },
  });
