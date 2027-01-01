import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    swipeContainer: {
      backgroundColor: AppStylesV2.primary,
    },
    actionRow: {
      backgroundColor: AppStylesV2.primary,
      paddingHorizontal: AppStylesV2.page_padding,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
    },
    actionRowRight: {
      borderTopRightRadius: 20,
      borderBottomRightRadius: 20,
    },
    actionRowLeft: {
      borderTopRightRadius: 20,
      borderBottomRightRadius: 20,
      paddingLeft: '8%',
    },
    contentWrapper: {
      borderRadius: AppStylesV2.border_radius,
      padding: 0,
      overflow: 'hidden',
    },
    contentWrapperBorder: {
    },
  });

export default styles;
