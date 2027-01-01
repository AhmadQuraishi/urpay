import {StyleSheet} from 'react-native';

export default (AppStylesV2) =>
  StyleSheet.create({
    subHeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      paddingHorizontal: 16,
      paddingTop: 32,
      gap: 8,
    },
    overlayStyle: {backgroundColor: AppStylesV2.new_color_1},
    sliderContent: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },
    popupTitle: {
      marginTop: 12,
      marginBottom: -8,
    },
    cardContainer: {
      borderRadius: 16,
      width: '100%',
    },
    cardTouchable: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 114,
      width: '100%',
      backgroundColor: AppStylesV2.background_default,
      borderRadius: 16,
    },
    textSpacing: {
      marginTop: 5,
    },
    cardWrapper: {
      width: '50%',
    },
  });