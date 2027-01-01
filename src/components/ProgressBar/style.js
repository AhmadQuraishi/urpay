import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      width: '100%',
      height: 5,
      borderRadius: 5,
      overflow: 'hidden',
    },
    progressBar: {
      height: '100%',
      alignSelf: 'flex-end',
      backgroundColor: AppStylesV2.background_light,
    },
  });

export default style;
