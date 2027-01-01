import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      marginBottom: appStylesV2.page_padding,
    },
    title: {
      marginBottom: appStylesV2.page_padding,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 200,
    },
  });

export default styles;
