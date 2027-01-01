import {StyleSheet} from 'react-native';
import {Dimensions} from 'react-native';

const styles = () =>
  StyleSheet.create({
    lottie: {width: 100, height: 100, alignSelf: 'center', marginBottom: 24},
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      height: Dimensions.get('window').height,
    },
  });

export default styles;
