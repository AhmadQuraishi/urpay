import {StyleSheet} from 'react-native';
import {AppStyles} from "../../../App.style";
import {Util} from "../../../util";

const _inputFieldHeight = 40;
const style = StyleSheet.create({
    borderColorValid: {
        borderColor: AppStyles.primary_color_1
    },
    borderColorInValid: {
        borderColor: AppStyles.secondary_color_3
    },
    shadowInvalid: {
        shadowColor: AppStyles.secondary_color_3,
        shadowOpacity: 0.5,
    },
    focusedInput: {
        borderWidth: 1,
        borderColor: AppStyles.primary_color_2,
        shadowOpacity: 0.5,
    },
    disabledInput: {
        opacity: 0.5
    },
    phoneInput: {
        paddingLeft: 30,
    },
    InputField: {
        shadowOffset: {width: 0, height: 0},
        shadowRadius: 5,
        opacity: 1,
        elevation: 1,
        paddingLeft: 5,
        height: _inputFieldHeight,
        fontSize: Util.Functions.FontSize(4),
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
        color: AppStyles.base_color_3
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
        color: AppStyles.secondary_color_3
    },
})

export default style
