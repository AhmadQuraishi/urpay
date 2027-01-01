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

    cardItem: {
      backgroundColor: AppStylesV2.background_light,
      overflow: 'hidden',
    },

    firstItem: {
      borderTopRightRadius: AppStylesV2.border_radius_16,
      borderTopLeftRadius: AppStylesV2.border_radius_16,
    },

    lastItem: {
      borderBottomRightRadius: AppStylesV2.border_radius_16,
      borderBottomLeftRadius: AppStylesV2.border_radius_16,
      marginBottom: 100,
    },
    contentContainerStyle: {
      paddingTop: 0,
    },
    rowWrapperStyle: {
      columnGap: 12,
      paddingBottom: 12,
    },
    listStyle: {
      paddingTop: 0,
      backgroundColor: 'transparent',
    },
  });

export default styles;
