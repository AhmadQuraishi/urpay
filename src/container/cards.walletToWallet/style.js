import {I18nManager, StyleSheet} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

const inputFieldHeight = AppStyles.inputHeight;
const style = StyleSheet.create({
    field: {
        marginBottom: 10,
        shadowOffset: {width: 0, height: 0},
        width: '100%',
        shadowRadius: 5,
        opacity: 1,
        elevation: Util.Functions.IsIOS() ? 1 : 0,
        paddingLeft: 5,
        paddingRight: 5,
        height: inputFieldHeight,
        fontSize: inputFieldHeight / 3.3,
        borderRadius: 4,
        paddingHorizontal: 15,
        borderColor: AppStyles.base_color_8,
        borderWidth: 1,
        backgroundColor: '#fff',
        textAlign: I18nManager.isRTL ? 'right' : 'left',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    label: {
        textAlign: 'left',
        marginBottom: 8,
        marginLeft: 2,
        color: AppStyles.base_color_3,
    },

});

export default style;
