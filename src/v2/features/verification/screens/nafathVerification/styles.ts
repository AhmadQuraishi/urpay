import {StyleSheet} from 'react-native';

export const style = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      paddingVertical: AppStylesV2.page_padding,
    },
    numberContainer: {
      marginVertical: AppStylesV2.page_padding * 2,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    numberTextContainer: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
    stepsWrapper: {
      marginVertical: AppStylesV2.page_padding * 2,
    },
  });
