import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

export const styles = (appStyles: AppStylesV2Type) =>
  StyleSheet.create({
    bannerContainer: {
      marginBottom: 16,
      borderRadius: appStyles.border_radius_16,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },
    bannerIcon: {
      marginRight: 8,
      marginTop: 2,
    },
  });
