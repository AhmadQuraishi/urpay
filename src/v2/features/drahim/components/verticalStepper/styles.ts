import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    stepRow: {
      flexDirection: 'row',
      gap: 12,
    },
    stepIndicatorColumn: {
      alignItems: 'center',
      width: 24,
    },
    stepDotHalo: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_light_accent,
    },
    stepDotCenter: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: AppStylesV2.content_accent,
    },
    stepDotPending: {
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: AppStylesV2.background_light_accent,
    },
    stepConnector: {
      width: 2,
      height: 50,
      backgroundColor: AppStylesV2.background_light_accent,
    },
    stepConnectorFirstItem: {
      marginTop: 4,
    },
    stepConnectorLastItem: {
      marginBottom: 4,
    },
    stepContent: {
      flex: 1,
      gap: 4,
      paddingBottom: 16,
    },
  });

export default styles;
