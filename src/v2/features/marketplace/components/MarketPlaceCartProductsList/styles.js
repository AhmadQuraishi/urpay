import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    listStyles: {
      backgroundColor: 'transparent',
      paddingTop: 24,
      paddingBottom: 8,
      // paddingHorizontal: 0,
    },
    cardContainer: {
      marginBottom: 10,
      // ...lightShadow(),
      borderColor: AppStylesV2.border_default,
      borderWidth: 1,
    },
  });
export default styles;
