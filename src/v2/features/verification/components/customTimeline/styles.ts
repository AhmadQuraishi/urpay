import {StyleSheet} from 'react-native';

export const style = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      marginVertical: AppStylesV2.page_padding,
    },
    stepContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      height: 64,
      // paddingStart: AppStylesV2.page_padding * 1.5,
    },
    stepCircleContainer: {
      alignItems: 'center',
      marginRight: AppStylesV2.page_padding,
    },
    stepNumber: {
      height: 40,
      width: 40,
      borderRadius: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },
    dashedLine: {
      width: 2,
      height: 32,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: AppStylesV2.border_default,
      backgroundColor: AppStylesV2.border_default,
      marginStart: AppStylesV2.page_padding * 2.2,
    },
    stepContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: 1,
    },
    stepLabel: {
      textAlignVertical: 'center',
      marginEnd: AppStylesV2.page_padding,
    },
  });
