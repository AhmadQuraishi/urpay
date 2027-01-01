import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    sectionHeaderText: {
      marginBottom: 10,
      color: AppStylesV2.content_paragraph,
      marginLeft: 10,
    },

    item: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
    },
    item_name: {
      flex: 1,
      flexDirection: 'column',
      marginLeft: 10,
      paddingRight: 20,
    },
    item_image: {
      overflow: 'hidden',
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_negative,
      borderRadius: 20,
    },
    item_image_Icon: {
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
      borderWidth: 1,
      borderColor: AppStylesV2.content_heading,
      marginRight: 5,
    },
  });

export default style;
