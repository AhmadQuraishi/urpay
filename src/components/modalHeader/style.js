// @flow

import {StyleSheet} from 'react-native';

// const screenWidth = Util.Functions.GetDeviceDimensions().width;
const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      width: 50,
      height: 5,
      backgroundColor: AppStylesV2.content_paragraph,
      marginVertical: 20,
      alignSelf: 'center',
      borderRadius: 5,
    },
  });

export default style;
