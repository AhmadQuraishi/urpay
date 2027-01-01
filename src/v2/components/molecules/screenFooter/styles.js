import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      // gap: AppStylesV2.page_padding,
      // marginBottom: AppStylesV2.page_padding * 1.5,
    },
    buttonsContainer: {
      marginTop: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding,
      marginHorizontal: AppStylesV2.page_padding,
    },
    horizontalButtonsContainer: {
      flexDirection: 'row',
    },

    button: {
      flex: 1,
    },

    linkContent: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      gap: 4,
    },
    linkContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 8,
    },
    bottomSheetFooterContainer: {
      flexDirection: 'row',
      padding: 16,
      justifyContent: 'space-around',
      gap: 16,
      marginBottom: 31,
    },
    bottomSheetChildrenContainer: {
      padding: 16,
      gap: 24,
      alignItems: 'center',
    },
  });

export default styles;
