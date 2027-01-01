import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    content: {
      flex: 1,
    },
    illustrationContainer: {
      flex: 1.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    textSection: {
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: 16,
    },
    title: {
      marginBottom: 24,
    },
    labelsContainer: {
      alignSelf: 'flex-start',
      paddingStart: AppStylesV2.page_padding * 3,
      gap: 8,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    tickCircleContainer: {
      marginRight: 8,
      backgroundColor: AppStylesV2.primary_300,
      borderRadius: 10,
      width: 20,
      height: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bulletDot: {
      marginRight: 8,
      backgroundColor: AppStylesV2.button_action,
      borderRadius: 4,
      width: 8,
      height: 8,
    },
  });

export default styles;
