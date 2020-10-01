import React from 'react'
import {TouchableOpacity, StyleSheet, Text} from 'react-native'
import style from './style.scss'
import Sass from '../../../App.scss';
import {AppStyles} from "../../../App.style";

type ButtonProps = {
    label: string,
    action: () => void,
    color: 'primary' | 'secondary' | 'dark',
    shape: 'square' | 'round',
    disabled: boolean,
};

const StandardButton = (props: ButtonProps) => {
    const {label, color, action, shape, disabled} = props
    const buttonMood = (color, shape) => {
        switch (color + " && " + shape) {
            case 'primary && square':
                return [style.primary, style.squareButton]
            case 'primary && round':
                return [{backgroundColor: AppStyles.button_primary, borderColor: AppStyles.button_primary}, style.rrBtn]
            case 'secondary && round':
                return [{backgroundColor: AppStyles.button_secondary, borderColor: AppStyles.button_secondary}, style.rrBtn]
            case 'secondary && square':
                return [style.secondary, style.squareButton]
            case 'dark && square':
                return [style.tertiary, style.squareButton]
            case 'dark && round':
                return [style.gray, style.rrBtn]
            default:
                return [style.primary, style.rrBtn]
        }
    }

    const buttonTxtMood = (color) => {
        switch (color) {
            case 'primary':
                return {color:AppStyles.font_white}
            case 'secondary':
                return {color:AppStyles.font_colored}
        }
    }

    return (
        <TouchableOpacity
            style={[disabled === true ? style.disableBtnOpacity : '', buttonMood(color, shape), props.style]}
            onPress={action} disabled={disabled}>
            <Text style={[styles(shape).Txt, buttonTxtMood(color)]}>{label}
            </Text></TouchableOpacity>
    )

}
StandardButton.defaultProps = {
    color: 'primary',
    shape: 'round',
    disabled: false,
}
const styles = (shape) => StyleSheet.create({
    Txt: {
        fontSize: shape === 'square' ? 14 : 18,
        color: shape === 'square' ? Sass.white : Sass.black,
        fontWeight: 'bold',
        textAlign: "center"
    },
})

export default StandardButton
