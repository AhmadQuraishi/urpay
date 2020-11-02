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
        color: AppStyles.content_heading_color_2,
        textAlign: 'center',
        fontWeight: "500",
        marginBottom: 20,
        letterSpacing: 0
    },
    message: {
        color: AppStyles.content_text_color_2,
        textAlign: 'center',
        letterSpacing: 0,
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
        backgroundColor: AppStyles.input_bg_color_2,
        marginRight:10,
        alignItems: 'center',
        justifyContent:'center',
        width: 60,
        height: 75,
        borderRadius: 5,
    },
    otpText: {
        color: '#fff'
    }
})

export default style
