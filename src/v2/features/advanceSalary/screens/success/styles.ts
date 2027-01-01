import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    hint: {
      fontWeight: 'bold',
      color: appStylesV2.content_body,
    },
    amountCenter: {
      alignSelf: 'center',
    },
    rowContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4,
      marginBottom: appStylesV2.page_padding,
    },
  });

export default styles;
