import {Platform, StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';
import languageUtil from 'src/util/languageUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    inputContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 24,
      marginTop: 8,
      flexDirection: languageUtil.isRTL() ? 'row' : 'row-reverse',
    },
    input: {
      fontWeight: Platform.select({
        ios: '500',
        android: 'bold',
      }),
      maxWidth: Util.Functions.GetDeviceDimensions().width - 150,
      color: AppStylesV2.content_heading,
      fontSize: 42,
    },
  });

export default styles;
