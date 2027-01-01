import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    footer: {paddingVertical: 15, alignItems: 'center'},
    shadow: {
      shadowColor: AppStylesV2.primary_shadow,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.05,
      shadowRadius: 2.5,
      elevation: 2,
    },
    cardItem: {
      backgroundColor: AppStylesV2.background_light,
      overflow: 'hidden',
    },
    firstItem: {
      borderTopRightRadius: AppStylesV2.border_radius_16,
      borderTopLeftRadius: AppStylesV2.border_radius_16,
      overflow: 'hidden',
    },

    lastItem: {
      borderBottomRightRadius: AppStylesV2.border_radius_16,
      borderBottomLeftRadius: AppStylesV2.border_radius_16,
      overflow: 'hidden',
      // backgroundColor: 'transparent',
      // marginBottom: 12,
    },
    cellPlaceholder: {
      backgroundColor: AppStylesV2.background_light,
      overflow: 'hidden',
      height: 88,
      paddingVertical: 2,
    },
    cellContainerPlaceholder: {
      padding: 2,
      backgroundColor: AppStylesV2.background_light,
      overflow: 'hidden',
    },
  });

export default styles;
