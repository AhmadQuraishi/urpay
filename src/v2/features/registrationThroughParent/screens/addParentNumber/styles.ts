import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: appStylesV2.background_default,
      padding: appStylesV2.page_padding,
    },
    inputContainer: {
      marginTop: appStylesV2.page_padding,
    },
    contactLink: {
      marginTop: appStylesV2.page_padding * 2,
      alignSelf: 'center',
    },
  });

export default styles;
