import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      width: '100%',
      borderRadius: AppStylesV2.border_radius,
      padding: AppStylesV2.page_padding,
      gap: 8,
      borderWidth: 0.5,
      borderColor: AppStylesV2.content_warning,
      backgroundColor: AppStylesV2.background_light_warning,
    },
    iconContainer: {
      alignItems: 'center',
    },
    textContainer: {
      flex: 1,
      alignItems: 'flex-start',
      gap: 4,
    },
    messageText: {},
    content_warning: AppStylesV2.content_warning,
  });

export default styles;
