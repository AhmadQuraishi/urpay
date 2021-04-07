import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const screenWidth = Util.Functions.GetDeviceDimensions().width;
const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        overflow: 'hidden',
        borderRadius: AppStyles.card_border_radius,
    },
    bgImg: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        left: 0,
        top: 0,
    },
});

export default style;
