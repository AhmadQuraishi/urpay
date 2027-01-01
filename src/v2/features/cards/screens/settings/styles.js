import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    // Main container styles
    container: {
      marginVertical: 16,
      gap: 16,
    },
    // Card styles
    cardContainer: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      padding: 16,
      gap: 16,
    },
    // Switch button styles
    switchButton: {
      marginBottom: 16,
    },
    // CardWithDetails styles
    cardWithDetails: {
      marginBottom: 24,
    },
    // Loader styles
    loader: {
      backgroundColor: AppStylesV2.background_light,
      opacity: 0.5,
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
    },
  });

export default styles;