import {StyleSheet} from 'react-native';

const styles = (appStylesV2) =>
  StyleSheet.create({
    iconContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      marginBottom: appStylesV2.page_padding,
      backgroundColor: appStylesV2.primary_50,
    },
    title: {
      alignSelf: 'center',
      textAlign: 'center',
      marginBottom: appStylesV2.page_padding,
      paddingHorizontal: appStylesV2.page_padding,
    },
    description: {
      alignSelf: 'center',
    },
    footer: {
      flexDirection: 'row',
      gap: appStylesV2.page_padding,
      paddingHorizontal: appStylesV2.page_padding,
      marginTop: appStylesV2.page_padding * 2,
    },
    cancelButton: {
      flex: 1,
    },
    confirmButton: {
      flex: 1,
    },
  });

export default styles;
