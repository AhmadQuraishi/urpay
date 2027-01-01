import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {
      backgroundColor: AppStylesV2.primary,
      flex: 1,
      marginTop: -24,
      marginHorizontal: -16,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 24,
    },
    card: {
      marginVertical: 16,
      backgroundColor: AppStylesV2.background_light_10,
      minWidth: '100%',
    },
    divider: {
      minWidth: '100%',
      opacity: 0.1,
      marginTop: 32,
    },
    iconContainer: {
      flexDirection: 'row-reverse',
    },
    viewAllButton: {
      height: 24,
      marginTop: 4,
    },
    titleStyles: {
      marginBottom: 16,
    },
    descriptionStyles: {
      marginTop: 0,
    },
    lottieStyle: {
      width: 210,
      height: 210,
    },
  });

export default styles;
