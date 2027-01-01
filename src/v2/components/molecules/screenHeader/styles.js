import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'column',
      paddingHorizontal: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding / 2,
    },

    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: AppStylesV2.page_padding,
    },

    leftComponent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },

    middleComponent: {
      position: 'absolute',
      left: 0,
      right: 0,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: -1,
    },

    rightComponent: {
      flexDirection: 'row',
      zIndex: 1,
      alignItems: 'center',
      gap: AppStylesV2.page_padding / 2,
    },

    descriptionContainer: {
      gap: AppStylesV2.page_padding / 4,
      alignItems: 'flex-start',
    },
    stepsContainer: {
      marginTop: AppStylesV2.page_padding / 2.5,
      marginBottom: AppStylesV2.page_padding,
    },
    actionButton: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      minWidth: 32,
      minHeight: 32,
    },
  });

export default styles;
