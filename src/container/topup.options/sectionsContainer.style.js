import {StyleSheet} from 'react-native';
import {Util} from '../../util';

const style = StyleSheet.create({
    animationContainer: {
        flexDirection: 'row',

        overflow: 'hidden',
    },
    mainContainer: {
        width: Util.Functions.GetDeviceDimensions().width,
        overflow: 'hidden',
    },
});

export default style;
