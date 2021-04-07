// @flow
import {StyleSheet, I18nManager} from 'react-native';
import {AppStyles} from '../../App.style';
import style from './TextInputField/style';
import {Util} from '../../util';


export const inputFieldHeight = 50;
export const SharedStyles: any = StyleSheet.create({
    borderColorValid: {
        borderColor: AppStyles.primary_color_1,
    },
    borderColorInValid: {
        borderColor: AppStyles.secondary_color_3,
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
        opacity: 0.5,
    },
    phoneInput: {
        paddingLeft: 30,
    },
    InputField: {
        shadowOffset: {width: 0, height: 0},
        shadowRadius: 5,
        opacity: 1,
        elevation: Util.Functions.IsIOS() ? 1 : 0,
        paddingLeft: 5,
        paddingRight: 5,
        height: inputFieldHeight,
        fontSize: inputFieldHeight / 3.3,
        borderRadius: AppStyles.card_border_radius,
        paddingHorizontal: 15,
        borderColor: AppStyles.base_color_8,
        textAlign: I18nManager.isRTL ? 'right' : 'left',
    },
    selectInputField: {
        fontSize: inputFieldHeight / 3.3,
        fontWeight: '300',
        color: AppStyles.base_color_1,
    },
    label: {
        textAlign: 'left',
        marginBottom: 8,
        marginLeft: 2,
    },
    errorMessage: {
        marginTop: 5,
        marginLeft: 3,
        textAlign: 'left',
        color: AppStyles.secondary_color_3,
    },
});

/**
 * get Input field main style based on the type.
 * @param styleType
 * @returns {{backgroundColor: string, color: string, borderWidth: number, shadowColor: string}}
 */
export const GetMainFieldType = (styleType: number): any => {
    switch (styleType) {
        case 1:
            return ({
                color: AppStyles.base_color_3,
                backgroundColor: AppStyles.base_color_10,
                shadowColor: AppStyles.supporting_color_1,
                borderWidth: 1,
                justifyContent: 'center',
            });
        default:
            return ({
                color: AppStyles.base_color_3,
                backgroundColor: AppStyles.base_color_10,
                shadowColor: AppStyles.supporting_color_1,
                borderWidth: 1,
                justifyContent: 'center',
            });
    }
};


/**
 * Style input field
 * @returns {[*]}
 */
export const StyleFieldBasedOnProps = (isFocused: boolean, styleType: number, isInvalid: boolean, isPhoneField: boolean, isDisabled: boolean): any => {
    const result = [SharedStyles.InputField, GetMainFieldType(styleType)];
    if (isFocused) {
        result.push(SharedStyles.focusedInput);
    }

    if (isDisabled === true) {
        result.push(SharedStyles.disabledInput);
    }

    if (isPhoneField) {
        result.push(SharedStyles.phoneInput);
    }

    if (isInvalid === true) {
        result.push(SharedStyles.borderColorInValid, SharedStyles.shadowInvalid);
    }

    return result;
};


/**
 * get field label style
 * @param styleType
 * @returns {{color: string}}
 * @constructor
 */
export const FieldLabelStyle = (styleType: any): any => {
    switch (styleType) {
        case 1:
            return ({
                color: AppStyles.base_color_3,
            });
        default:
            return ({
                color: AppStyles.base_color_3,

            });
    }
};
