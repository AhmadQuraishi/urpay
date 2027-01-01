import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_default,
    },
    title: {
      marginBottom: 50,
    },
    icon: {
      marginBottom: 40,
    },
    description: {
      marginTop: 24,
    },
  });

export default styles;
