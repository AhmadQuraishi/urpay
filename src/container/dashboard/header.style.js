import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        height: Util.Functions.IsIOS() === true ? AppStyles.dashboard_header_height : AppStyles.dashboard_header_height + 20,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    profileMovedPart: {
        position: 'absolute',
        bottom: 0,
        left: -1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textMovedPart: {
        position: 'absolute',
        bottom: 15,
        left: 110,
    },
});

export default style;
