import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
      padding: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 24,
    },
    headerText: {
      marginRight: 4,
    },
    itemsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    itemCard: {
      width: 64,
      height: 64,
      borderRadius: 12,
      backgroundColor: AppStylesV2.button_tertiary,
      overflow: 'hidden',
      justifyContent: 'center',
      alignItems: 'center',
    },
    itemImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    overflowCard: {
      width: 64,
      height: 64,
      borderRadius: 12,
      backgroundColor: AppStylesV2.button_secondary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    overflowText: {
      color: AppStylesV2.button_primary,
    },
  });

export default styles;
