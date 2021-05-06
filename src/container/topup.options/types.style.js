import {StyleSheet} from 'react-native';
import {Util} from '../../util';

const screenWidth = Util.Functions.GetDeviceDimensions().width;
const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    typeContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: 120,
        width: screenWidth * 0.3,
        marginBottom: 20,
    },
    typeLabel: {
        textAlign: 'center',
        marginTop: 10,
    },
});

export default style;
