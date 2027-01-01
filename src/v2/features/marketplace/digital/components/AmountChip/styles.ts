import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    container: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
      minHeight: 40,
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: 12,
      borderRadius: appStylesV2.border_radius_50,
    },
    selected: {
      backgroundColor: appStylesV2.dark,
    },
    unselected: {
      borderWidth: 1,
      borderColor: appStylesV2.border_default,
      backgroundColor: appStylesV2.background_light,
    },
    oldAmountContainer: {
      justifyContent: 'center',
      opacity: 0.6,
    },
    strikethrough: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 1,
    },
  });

export default styles;
