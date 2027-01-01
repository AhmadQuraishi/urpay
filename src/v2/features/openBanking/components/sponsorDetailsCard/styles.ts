import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    sponsorDetailsCard: {
      borderRadius: AppStylesV2.border_radius_12,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      padding: 16,
      gap: 16,
      backgroundColor: AppStylesV2.background_light,
    },
    sponsorDetailsTitle: {
      marginBottom: 4,
    },
    sponsorDetailsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
  });

export default styles;
