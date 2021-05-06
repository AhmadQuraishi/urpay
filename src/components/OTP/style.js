import {StyleSheet, Platform, I18nManager} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';


const style = StyleSheet.create({
    textContainer: {
        marginTop: 30,
        justifyContent: 'center',
        paddingLeft: '10%',
        paddingRight: '10%',
        alignSelf: 'center',
    },
    header: {
        color: AppStyles.base_color_1,
        textAlign: 'center',
        marginBottom: 20,
        letterSpacing: 0,
    },
    bodyContainer: {
        flex: 1,
        padding: 0,
        position: 'absolute',
        height: '100%',
        width: '100%',
        paddingTop: AppStyles.header_height,
    },
    message: {
        color: AppStyles.base_color_1,
        textAlign: 'center',
        letterSpacing: 0,

    },
    inputFieldsMainContainer: {
        marginTop: 15,
        flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignSelf: 'center',
        width: '80%',

    },
    inputField: {

        width: '100%',
        alignSelf: 'center',
        opacity: 0,
        position: 'absolute',
    },
    otpFields: {

        alignItems: 'center',
        justifyContent: 'center',
        width: 60,
        height: 60,
        borderBottomWidth: 2,
    },
    otpText: {
        color: AppStyles.base_color_1,
    },
});

export default style;
