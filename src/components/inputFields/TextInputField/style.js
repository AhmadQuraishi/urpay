import {StyleSheet} from 'react-native';
import {AppStyles} from "../../../App.style";
import {Util} from "../../../util";

const _inputFieldHeight = 40;
const style = StyleSheet.create({
    borderColorValid: {
        borderColor: AppStyles.inputField_success
    },
    borderColorInValid: {
        borderColor: AppStyles.inputField_warning
    },
    borderColorNormal: {
        borderColor: AppStyles.inputField_color_1
    },
    shadowInvalid: {
        shadowColor: AppStyles.inputField_warning,
        shadowOpacity: 0.5,
    },
    focusedInput:{
        shadowOpacity: 0.5,
    },
    disabledInput:{
        opacity:0.5
    },
    phoneInput:{
        paddingLeft: 30,
    },
    InputField: {
        borderColor: 'transparent',
        shadowColor: AppStyles.inputField_selected_border,
        shadowOffset: {width: 0, height: 0},
        shadowRadius: 5,
        color: AppStyles.inputField_selected_border,
        opacity: 1,
        elevation: 5,
        borderWidth: 1,
        paddingLeft: 5,
        height: _inputFieldHeight,
        backgroundColor: "#fff",
        fontSize: 14,
        borderRadius: 4,
        paddingHorizontal: 15,
    },
    label: {
        fontSize: Util.Functions.FontSize(13),
        textAlign: 'left',
        fontWeight: "400",
        color: AppStyles.font_light,
        marginBottom: 8,
        marginLeft: 2
    },
    mobileStartCodeText: {
        position: 'absolute',
        marginLeft: 10,
        zIndex: 2,
        color: AppStyles.font_light
    },
    mobileStartCodeTextAndroid: {
        position: 'absolute',
        marginLeft: 10,
        zIndex: 2,
        color: AppStyles.font_light
    },
    errorMessage: {
        marginTop: 5,
        marginLeft: 3,
        textAlign: 'left',
        fontWeight: "300",
        fontSize: Util.Functions.FontSize(9),
        color: AppStyles.inputField_warning
    },
})

export default style
