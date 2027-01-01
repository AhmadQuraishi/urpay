import {StyleSheet} from 'react-native';
import languageUtil from 'urpay/utils/languageUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    textContainer: {
      gap: 8,
      marginHorizontal: AppStylesV2.page_padding,
      marginVertical: AppStylesV2.page_padding,
    },
    itemContainer: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: AppStylesV2.page_padding,
    },
    draggableList: {
      flexGrow: 1,
    },
    iconTextContainer: {
      gap: AppStylesV2.page_padding,
      flexDirection: 'row',
      paddingVertical: AppStylesV2.page_padding / 2,
    },
    skeleton: {
      position: 'absolute',
      alignSelf: 'center',
      right: 0,
      transform: [{rotateY: languageUtil.isRTL() ? '180deg' : '0deg'}],
    },

    button: {
      marginHorizontal: AppStylesV2.page_padding,
      position: 'absolute',
      left: 0,
      right: 0,
    },
  });

export default styles;
