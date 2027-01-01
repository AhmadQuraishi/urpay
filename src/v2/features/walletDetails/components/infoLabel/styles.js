import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    iconStyle: AppStylesV2.content_paragraph,
    icon: {
      marginTop: 2,
    },
    textContainer: {
      flexDirection: 'row',
      gap: 4,
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      alignContent: 'flex-start',
      textAlignVertical: 'top',
    },
  });

export default styles;
