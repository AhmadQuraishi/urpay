import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    iconButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: 16,

    },
    skeletonContainer: {
      position: 'absolute',
      top: 0,
      left: 10,
      right: 0,
      bottom: 0
    },
    // Button container styles
    buttonContainer: {
      marginTop: 24,
      marginVertical: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    // Content container styles
    contentContainer: {
      marginBottom: 20,
      marginTop: 20,
    },
    carouselContainer: {
      opacity: 1,
    },
    // Bottom section styles
    bottomSection: {
      marginBottom: 24,
    },
    benefitsContainer: {
      marginBottom: 24,
    },
    startGradient: '#0a1747',
    endGradient: '#3e53b5'
  });

export default styles;
