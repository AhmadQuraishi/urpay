import {StyleSheet} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 5,
        zIndex: 5,
    },
    item: {
        width: 5,
        height: 5,
        marginRight: 5,
        backgroundColor: AppStyles.primary_color_1,
        borderRadius: 10 / 2,
    },
});

export default style;
