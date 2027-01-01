import {StyleSheet} from 'react-native';
import {Util} from 'src/util';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      height: Util.Functions.GetDeviceDimensions().height,
      backgroundColor: 'transparent',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    body: {
      width: '100%',
      paddingVertical: 10,
      backgroundColor: AppStylesV2.background_default,
      borderRadius: 24,
      padding: AppStylesV2.page_padding,
      marginBottom: 100,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    title: {
      flexGrow: 1,
    },
    text: {
      marginVertical: AppStylesV2.page_padding,
    },
    buttons: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
    },
    button: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    btnContainer: {
      flexGrow: 0.5,
    },
    image: {
      width: 30,
      height: 30,
      resizeMode: 'contain',
    },
  });

export default styles;
