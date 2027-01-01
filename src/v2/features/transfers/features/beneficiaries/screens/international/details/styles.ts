import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    screenStyle:{
gap: 24
    },
    profileSection: {
      alignItems: 'center',
    },

    statusTag: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      marginTop: 8,
      borderRadius: AppStylesV2.border_radius,
      paddingHorizontal: AppStylesV2.page_padding / 2,
      paddingVertical: AppStylesV2.page_padding / 4,
    },

    actionButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
    },

    transferOptionsTitle: {
      paddingVertical: 16,
      marginBottom:14
    },

    mtoIconContainer: {
      paddingHorizontal: 8,
      overflow: 'hidden',
    },

    paginationDots: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 16,
      gap: 8,
    },
    paginationDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: AppStylesV2.border_default,
    },
    paginationDotActive: {
      backgroundColor: AppStylesV2.primary,
      width: 24,
    },
  });

export default styles;
