import {StyleSheet} from 'react-native';
import {Util} from '../../util';

const style = StyleSheet.create({
    mainContainer: {
        overflow: 'hidden',
        width:Util.Functions.GetDeviceDimensions().width,
    },
});

export default style;
