import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) => {
  return StyleSheet.create({
    prizeContainer: {
      marginHorizontal: AppStylesV2.page_padding,
      marginTop: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_action,
      borderRadius: AppStylesV2.border_radius,
      padding: AppStylesV2.page_padding,
      rowGap: AppStylesV2.page_padding,
    },
    prize: {
      flexDirection: 'row',
      columnGap: 8,
    },
    banner: {
      flex: 1,
      rowGap: 10,
    },
    amount: {
      alignItems: 'flex-start',
      alignSelf: 'flex-start',
      marginTop: 2,
    },
    slash: {
      marginHorizontal: 5,
    },
    leftContent: {
      flexDirection: 'row',
      alignItems: 'center',
      flexGrow: 1,
    },
    bottomInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    endInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 5,
      opacity: 0.7,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    nextInfo: {
      opacity: 0.7,
    },
  });
};

export default styles;
