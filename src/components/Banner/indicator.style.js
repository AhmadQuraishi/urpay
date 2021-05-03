import {StyleSheet} from 'react-native';
import {Util} from '../../util';

const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        flexDirection: Util.Functions.IsIOS() === true ? 'column' : 'row',
        right: Util.Functions.IsIOS() === true ? 10 : undefined,
        top: Util.Functions.IsIOS() === false ? 10 : undefined,
        alignItems: 'center',
        justifyContent: 'center',
        height: Util.Functions.IsIOS() === true ? '100%' : undefined,
        width: Util.Functions.IsIOS() === false ? '100%' : undefined,
    },
    item: {
        width: 10,
        height: 10,
        borderRadius: 10 / 2,
        marginBottom: Util.Functions.IsIOS() === true ? 5 : undefined,
        marginRight: Util.Functions.IsIOS() === false ? 5 : undefined,
    },
});

export default style;
