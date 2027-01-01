import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    imagesContainer: {
      width: 55,
      flexDirection: 'row',
      marginRight: 10,
      overflow: 'hidden',
      alignItems: 'center',
      backgroundColor: AppStylesV2.content_paragraph,
      borderRadius: 7,
    },
    image: {
      width: 55,
      height: 55,
    },
    multipleImages: {
      marginLeft: -35,
      overflow: 'hidden',
      borderWidth: 3,
      borderColor: AppStylesV2.content_paragraph,
      borderRadius: 7,
    },
    twoImages: {
      marginLeft: -22.5,
    },
    firstImage: {zIndex: 10, elevation: 5},
    basicAccMainContainer: {
      flexDirection: 'column',
      borderColor: AppStylesV2.border_default,
      borderTopWidth: 1,
      padding: 20,
    },
    basicAccContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: AppStylesV2.background_default,
    },
    basicAccText: {
      paddingTop: 10,
      color: AppStylesV2.content_body,
    },
  });

export default style;
