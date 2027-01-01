import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: appStylesV2.background_default,
    },
    headerAmountContainer: {
      alignItems: 'center',
      paddingVertical: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_default,
    },
    contentWrap: {
      flex: 1,
    },
    buttonContainer: {
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: appStylesV2.page_padding,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    cardZero: {
      padding: 0,
    },
  });

export default styles;
