import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    card: {
      marginTop: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding,
      marginHorizontal: 8,
      borderRadius: AppStylesV2.page_padding,
    },
    block: {
      gap: 8,
    },
    statGroup: {
      gap: 4,
    },
    usedGroup: {
      gap: 8,
    },
    divider: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
      marginVertical: 16,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: AppStylesV2.button_primary,
    },
    amountSelfStart: {
      alignSelf: 'flex-start',
    },
    usedRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    progressBar: {
      height: 8,
      borderRadius: 4,
    },
    slash: {
      marginHorizontal: 2,
    },
  });

export default style;
