import React from 'react'
import {TouchableOpacity, StyleSheet, Text, ActivityIndicator} from 'react-native'
import {AppStyles} from "../../../App.style";
import {Util} from "../../../util";

type ButtonProps = {
    label: string,
    loading: boolean,
    spinnerColor:string,
    action: () => void,
    color: 'primary' | 'secondary' | 'dark' | 'white',
    shape: 'square' | 'round',
    withShadow?: boolean,
    disabled: boolean,
    style: Object,
    fontStyle: Object,
};

const StandardButton = (props: ButtonProps) => {
    const {label, color, action, shape, disabled} = props

    const buttonMood = (color, shape) => {
        switch (color + " && " + shape) {
            case 'primary && square':
                return [styles().primary, styles().squareButton]
            case 'primary && round':
                return [styles().primary, styles().rrBtn]
            case 'secondary && round':
                return [styles().secondary, styles().rrBtn]
            case 'secondary && square':
                return [styles().secondary, styles().squareButton]
            case 'dark && square':
                return [styles().tertiary, styles().squareButton]
            case 'dark && round':
                return [styles().gray, styles().rrBtn]
            case 'white && round':
                return [styles().white, styles().rrBtn]
            case 'white && square':
                return [styles().white, styles().squareButton]
            default:
                return [styles().primary, styles().rrBtn]
        }
    }

    const buttonTxtMood = (color) => {
        switch (color) {
            case 'primary':
                return styles().primaryTxt
            case 'secondary':
                return styles().secondaryTxt
            case 'white':
                return styles().whiteBtnTxt
        }
    }

    const spinnerColor = (color) => {
        if(props.spinnerColor){
            return props.spinnerColor
        }else {
            switch (color) {
                case 'primary':
                    return AppStyles.font_white;
                case 'secondary':
                    return AppStyles.font_white;
                case 'white':
                    return AppStyles.font_white;
            }
        }
    }

    return (
        <TouchableOpacity
            style={[disabled === true ? styles().disableBtnOpacity : '', buttonMood(color, shape), props.withShadow ? styles().shadow : null, props.style]}
            onPress={action} disabled={disabled}>
            {
                props.loading ? <ActivityIndicator color={spinnerColor(color)}/>
                    :
                    <Text style={[styles(shape).Txt, buttonTxtMood(color), props.fontStyle]}>
                        {label}
                    </Text>
            }
        </TouchableOpacity>
    )

}
const styles = (shape) => StyleSheet.create({
    Txt: {
        fontSize: shape === 'square' ? Util.Functions.FontSize(11) : Util.Functions.FontSize(11),
        color: shape === 'square' ? AppStyles.font_white : '#000',
        fontWeight: "600",
        textAlign: "center"
    },
    primary: {
        backgroundColor: AppStyles.button_primary,
        borderColor: AppStyles.button_primary,
    },
    secondary: {
        backgroundColor: AppStyles.button_secondary,
        borderColor: AppStyles.button_secondary,
    },
    tertiary: {
        backgroundColor: AppStyles.button_dark,
        borderColor: AppStyles.button_dark,
    },

    primaryTxt: {
        color: AppStyles.font_white,
    },
    secondaryTxt: {
        color: AppStyles.font_white,
    },
    tertiaryTxt: {
        color: AppStyles.font_white,
    },
    whiteBtnTxt: {
        color: AppStyles.font_colored,
    },
    white: {
        backgroundColor: AppStyles.button_white,
        borderColor: AppStyles.button_primary,
        borderWidth: 2,
    },
    disableBtnTxt: {
        color: '#000',
        fontSize: Util.Functions.FontSize(13),
    },
    shadow: {
        shadowColor: AppStyles.shadow_color_2,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5
    },
    disableBtnOpacity: {
        opacity: AppStyles.disabled_opacity,
    },
    rrBtn: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        height: 40,
        width: 113,
        borderRadius: 23,
    },
    gray: {
        backgroundColor: AppStyles.button_disabled,
        borderColor: AppStyles.button_disabled,
    },
    squareButton: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 33,
        width: 90,
        borderRadius: 5,

    }
})

StandardButton.defaultProps = {
    color: 'primary',
    shape: 'round',
    disabled: false,
}


export default StandardButton
