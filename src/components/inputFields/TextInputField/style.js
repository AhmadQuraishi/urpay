import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mobileStartCodeText: {
      position: 'absolute',
      marginLeft: 10,
      zIndex: 2,
      color: AppStylesV2.content_paragraph,
    },
    mobileStartCodeTextAndroid: {
      position: 'absolute',
      marginLeft: 10,
      zIndex: 100,
      color: AppStylesV2.content_paragraph,
    },
    iconContainer: {
      position: 'absolute',
      right: 0,
      marginRight: 10,
      zIndex: 2,
    },
    actionContainer: {
      position: 'absolute',
      right: 10,
      marginRight: 16,
      zIndex: 2,
    },
    maxLength: {
      position: 'absolute',
      paddingHorizontal: 5,
      textAlign: 'right',
      width: '100%',
      bottom: 5,
    },
  });

export default style;
