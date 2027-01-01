import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 200,
    },
    text: {
      color: AppStylesV2.content_inverted,
      textAlign: 'left',
      flex: 1,
      marginHorizontal: 5,
      paddingHorizontal: 5,
    },
    iconContainer: {
      backgroundColor: AppStylesV2.background_light_10,
      height: 34,
      width: 34,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconViewCircle: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.neutrals_200,
      borderRadius: 500,
      padding: 32,
    },
  });

export default style;
