import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 80,
      backgroundColor: appStylesV2.background_default,
    },
    title: {
      marginTop: 20,
    },
    description: {
      marginTop: 5,
    },
  });

export default styles;
