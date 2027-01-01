import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 10,
    },
    item_name: {
      flex: 1,
      flexDirection: 'column',
      marginLeft: 10,
      paddingRight: 20,
    },
    item_nameCircle: {
      overflow: 'hidden',
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_negative,
      borderRadius: 20,
    },
    item_nameCircle_pattern: {
      position: 'absolute',
      opacity: 0.5,
      transform: [{rotate: '90deg'}],
    },
    item_leftIconsContainer: {
      marginLeft: 'auto',
      flexDirection: 'row-reverse',
      alignItems: 'center',
    },
    notFoundText: {
      alignSelf: 'center',
      color: AppStylesV2.content_paragraph,
    },
    actionButt: {
      width: 80,
      height: 30,
      marginRight: 5,
      borderWidth: 0,
    },
    actionButtLabel: {
      color: AppStylesV2.secondary_yellow,
    },
  });

export default style;
