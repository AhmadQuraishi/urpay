import {StyleSheet} from 'react-native';
import {Util} from '../../util';

const style = StyleSheet.create({
    animationContainer: {
        flexDirection: 'row',
    },
    mainContainer: {
        paddingHorizontal: 10,
        width: Util.Functions.GetDeviceDimensions().width,
    },
});

export default style;
