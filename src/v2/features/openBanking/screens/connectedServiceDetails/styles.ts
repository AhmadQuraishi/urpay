import {StyleSheet, Platform} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    providerHeader: {
      alignItems: 'center',
      marginBottom: 24,
      gap: 4,
    },
    logoCircle: {
      width: 56,
      height: 56,
      borderRadius: 36,
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 4,
      ...Platform.select({
        ios: {
          shadowColor: AppStylesV2.primary_shadow,
          shadowOffset: {width: 0, height: 1},
          shadowOpacity: 0.08,
          shadowRadius: 4,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    logo: {
      borderRadius: 20,
    },
    providerName: {
      marginTop: 4,
    },
    statusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
  });

export default styles;
