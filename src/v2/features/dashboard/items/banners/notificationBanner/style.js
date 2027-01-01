import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      marginHorizontal: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light_30,
      borderRadius: 16,
      gap: 8,
      paddingVertical: 16,
      paddingHorizontal: 16,
      alignItems:'center'
    },
    textStyle: {flex: 1},
    titleButtonContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },

    closeIcon: {alignSelf: 'center', flexShrink: 1},

    mainColor: AppStylesV2.content_inverted,
  });

export default styles;
