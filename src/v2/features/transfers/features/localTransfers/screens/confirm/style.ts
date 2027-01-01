import {StyleSheet} from 'react-native';

const styles = (appStylesV2) =>
  StyleSheet.create({
    disclaimer: {
      marginBottom: 16,
    },
    ibanContainer: {
      backgroundColor: appStylesV2.background_light,
      borderRadius: 16,
      paddingVertical: 16,
    },
    header: {
      paddingHorizontal: 20,
    },
  });

export default styles;
