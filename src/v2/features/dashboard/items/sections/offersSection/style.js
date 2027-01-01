import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap: 8,
      justifyContent: 'space-between',
    },
    firstGroup: {
      flex: 1,
      gap: 8,
    },
    secondGroup: {
      flex: 1,
      gap: 8,
    },

    firstCard: {
      backgroundColor: AppStylesV2.background_default,
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
    },
    secoundCard: {
      backgroundColor: AppStylesV2.background_default,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    thirdCard: {
      backgroundColor: AppStylesV2.background_default,
      justifyContent: 'space-between',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding,
    },
    mainCard: {
      backgroundColor: AppStylesV2.primary,
      justifyContent: 'space-between',
      color: AppStylesV2.content_inverted,
      paddingVertical: AppStylesV2.page_padding,
      buttonColor: AppStylesV2.content_heading,
    },
    mainTitle: {
      marginEnd: AppStylesV2.page_padding,
      color: AppStylesV2.content_inverted,
    },
    button: {
      flexDirection: 'row',
      backgroundColor: AppStylesV2.primary_100,
      borderRadius: AppStylesV2.border_radius_50,
      paddingVertical: AppStylesV2.page_padding / 2,
      paddingHorizontal: AppStylesV2.page_padding,
      alignItems: 'center',
      alignSelf: 'flex-start',
    },
    image: {
      width: 34.2,
      height: 34.2,
      borderRadius: AppStylesV2.border_radius_50,
    },

    text: {flex: 1},
  });

export default styles;
