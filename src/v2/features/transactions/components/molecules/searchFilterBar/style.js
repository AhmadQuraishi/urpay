import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 16,
      backgroundColor: AppStylesV2.background_light,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      borderRadius: 100,
      overflow: 'hidden',
      height: 40,
      justifyContent: 'center',
    },
    buttonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
    },

    selectedContainer: {
      backgroundColor: AppStylesV2.background_dark,
    },
    container: {
      flexDirection: 'row',
      gap: 8,
    },
    rowCenterAlign: {flexDirection: 'row', alignItems: 'center', gap: 4},
    iconStyle: {
      height: 16,
      width: 16,
    },
    content_inverted: AppStylesV2.content_inverted,
    content_paragraph: AppStylesV2.content_paragraph,
  });

export default styles;
