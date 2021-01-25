import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';


const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        paddingTop: 30,
        backgroundColor: AppStyles.body_bg_color_4,
    },
    message: {
        color: AppStyles.base_color_3,
        marginBottom: 20,
    },
    formBodyContainer: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        paddingHorizontal: 30,
        marginBottom: 20,
    },
    inputStyle: {
        backgroundColor: 'transparent',
    },
    textStyle: {
        fontSize: Util.Functions.FontSize(20),
        textAlign: 'center',
    },
});

export default style;
