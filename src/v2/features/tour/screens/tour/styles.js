import {StyleSheet} from 'react-native';

const styles = (appStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: appStylesV2.background_default,
      paddingHorizontal: 0,
      marginTop: -30
    },
    imageContainer: {
      flex: 0.7,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: appStylesV2.button_secondary,
      borderBottomRightRadius: 50,
    },
    carouselContainer: {
      flex: 1,
    },
    content: {
      flex: 0.3,
      paddingHorizontal: appStylesV2.page_padding,
      alignItems: 'center',
      paddingTop: appStylesV2.page_padding * 3,
    },
    title: {
      textAlign: 'center',
      marginTop: appStylesV2.page_padding,
      marginBottom: appStylesV2.page_padding,
    },
    description: {
      textAlign: 'center',
      marginBottom: appStylesV2.page_padding * 2,
      color: appStylesV2.content_paragraph,
    },
    paginationContainer: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    pagination: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    dotStyle: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginHorizontal: 4,
    },
    inactiveDotStyle: {
      width: 6,
      height: 6,
      borderRadius: 3,
      marginHorizontal: 4,
    },
    CarouselContentContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default styles;
