import {StyleSheet} from 'react-native';

const style = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      paddingVertical: AppStylesV2.page_padding,
    },
    stepsContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      width: '100%',
    },
    stepItem: {
      alignItems: 'center',
      flex: 1,
      minWidth: 80,
      flexDirection: 'row',
      justifyContent: 'center',
    },
    stepItemContent: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 48,
      width: 48,
      borderRadius: 24,
      marginBottom: 8,
    },
    imageIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      marginBottom: 8,
    },
    textWrapper: {
      alignItems: 'center',
    },
    textContainer: {
      fontSize: 12,
      color: AppStylesV2.content_paragraph,
      textAlign: 'center',
      lineHeight: 16,
      fontWeight: '500',
    },
    dividerContainer: {
      position: 'absolute',
      top: '25%',
      left: '75%',
      right: 0,
      bottom: '75%',
      width: '50%',
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: AppStylesV2.border_default,
      backgroundColor: 'transparent',
    },
  });

export default style;
