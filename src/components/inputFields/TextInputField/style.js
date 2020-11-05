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
        shadowColor: AppStyles.danger_color,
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
        shadowOffset: {width: 0, height: 0},
        shadowRadius: 5,
        opacity: 1,
        elevation: 1,
        paddingLeft: 5,
        height: _inputFieldHeight,
        fontSize: 14,
        borderRadius: 4,
        paddingHorizontal: 15,
    },
    label: {
        textAlign: 'left',
        marginBottom: 8,
        marginLeft: 2
    },
    mobileStartCodeText: {
        position: 'absolute',
        marginLeft: 10,
        zIndex: 2,
        color: AppStyles.input_text_color_1
    },
    mobileStartCodeTextAndroid: {
        position: 'absolute',
        marginLeft: 10,
        zIndex: 2,
    },
    errorMessage: {
        marginTop: 5,
        marginLeft: 3,
        textAlign: 'left',
        color: AppStyles.danger_color
    },
})

export default style
