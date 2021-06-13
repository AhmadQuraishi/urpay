import {StyleSheet} from 'react-native';
import {Util} from '../../util';

const style = StyleSheet.create({
  mainContainer: {
    overflow: 'hidden',
    height:Util.Functions.GetDeviceDimensions().height * 0.7
  },
  closeButton: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
});

export default style;
