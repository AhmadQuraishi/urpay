import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStylesV2: typeof AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
    },
    IconContainer: {
      alignItems: 'center',
      paddingHorizontal: appStylesV2.page_padding,
      marginVertical: appStylesV2.page_padding * 2, 
      width: 140,
      height: 140,
      borderRadius: 70,
      justifyContent: 'center',
      alignSelf: 'center',
    },
  });
