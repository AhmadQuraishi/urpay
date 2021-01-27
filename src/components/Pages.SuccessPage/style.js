import {StyleSheet, Dimensions} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.primary_color_2,
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
        alignItems: 'center',
    },

    bigText: {
        textAlign: 'center',
        color: AppStyles.base_color_10,
    },
    animationIcon: {
        width: 350,
        height: 350,
    },
    lineSeparator: {
        backgroundColor: '#fff',
        width: 30,
        height: 5,
        borderRadius: 5,
        marginTop: 20,
        marginBottom: 20,
    },
    backButt: {
        width: '100%',
        marginBottom: 20,
    },

});
export default style;
