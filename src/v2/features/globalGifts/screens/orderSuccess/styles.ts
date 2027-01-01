import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    shareButton: {
      alignSelf: 'center',
      marginTop: appStylesV2.page_padding * 3,
      marginBottom: appStylesV2.page_padding * 1.5,
    },
  });

export default styles;
