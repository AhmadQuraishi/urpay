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
      borderColor: AppStylesV2.border_action,
      borderWidth: 1.5,
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: AppStylesV2.page_padding,
    },
    divider: {
      flexGrow: 1,
      height: 1,
      backgroundColor: AppStylesV2.neutrals_300,
      marginHorizontal: AppStylesV2.page_padding,
    },
    items: {
      flexGrow: 1,
      rowGap: 12,
      marginVertical: AppStylesV2.page_padding,
    },
    item: {
      flexDirection: 'row',
    },
    instructions: {
      flex: 1,
    },
  });

export default styles;
