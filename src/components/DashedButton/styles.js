import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      borderRadius: 16,
      padding: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'transparent',
    },
    dashedBorder: {
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: AppStylesV2.primary_100,
      borderRadius: AppStylesV2.border_radius,
    },
    normalBorder: {
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: AppStylesV2.primary_100,
      borderRadius: AppStylesV2.border_radius,
    },
    content: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 7,
    },
    cardContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatar: {
      marginRight: 6.5,
    },
  });

export default styles;
