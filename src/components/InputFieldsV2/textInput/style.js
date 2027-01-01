import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    iconContainer: {
      position: 'absolute',
      right: 0,
      zIndex: 2,
    },
    actionContainer: {
      position: 'absolute',
      right: 10,
      marginRight: 16,
      zIndex: 2,
    },
    notAnimatedLabelStyle: {
      fontSize: 10,
      color: AppStylesV2.content_paragraph,
    },
    safeArea: {
      height: AppStylesV2.modalHeight - 25,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: 24,
    },
    leftIcon: {
      width: 34,
      height: 34,
      backgroundColor: 'transparent',
    },
  });

export default style;
