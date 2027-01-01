import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    dropShadow: {
      shadowcolor: AppStylesV2.content_heading,
      shadowOpacity: 0.1,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowRadius: 6,
    },
    image: {width: 85, borderRadius: 14, height: 100, opacity: 0.6},
    contentContainer: {
      borderRadius: 16,
      height: 116,
      marginBottom: 8,
      justifyContent: 'center',
      padding: 8,
      flexDirection: 'row',
      backgroundColor: AppStylesV2.background_light,
    },
    rightContent: {
      flex: 1,
      marginLeft: 8,
      justifyContent: 'space-between',
    },
    title: {
      opacity: 0.3,
    },
  });
export default styles;
