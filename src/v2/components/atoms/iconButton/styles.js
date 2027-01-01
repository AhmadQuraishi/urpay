import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      flexDirection: 'column',
      gap: 4,
    },

    text: {
      color: AppStylesV2.content_inverted,
      size: 'XS',
      disabled: AppStylesV2.content_disabled,

    },
  });

export default styles;
