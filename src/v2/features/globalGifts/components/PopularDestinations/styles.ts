import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      width: '100%',
      gap: 16,
    },
    list: {
      gap: 24,
      paddingRight: 8,
    },
    item: {
      alignItems: 'center',
      gap: 2,
    },
    flag: {
      width: 40,
      height: 40,
    },
    label: {
      marginTop: 2,
    },
  });

export default styles;
