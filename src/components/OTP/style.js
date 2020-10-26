import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.bg_color_2,
    },
    textContainer: {
        marginTop: '10%',
        justifyContent: 'center',
        paddingLeft: '10%',
        paddingRight: '10%'
    },
    header: {
        color: AppStyles.font_white,
        fontSize: Util.Functions.FontSize(18),
        textAlign: 'center',
        fontWeight: "500",
        marginBottom: 20,
        letterSpacing: 0
    },
    message: {
        color: AppStyles.font_white,
        fontSize: Util.Functions.FontSize(10),
        textAlign: 'center',
        fontWeight: "400",
        letterSpacing: 0,
        lineHeight: 20,
        marginBottom: 20
    },
    inputFieldsMainContainer: {
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignSelf: 'center',
        width: '70%'
    },
    inputField: {
        display: 'none',
    },
    otpFields: {
        backgroundColor: 'rgba(255,255,255,0.08)',
        alignItems: 'center',
        justifyContent:'center',
        width: 60,
        height: 75,
        borderRadius: 5,
    },
    otpText: {
        fontSize: Util.Functions.FontSize(30),
        fontWeight:"700",
        textAlign: 'center',
        color: '#fff'
    }
})

export default style
