import React from 'react'
import {TouchableOpacity, StyleSheet, Text} from 'react-native'
import style from './style.scss'
import Icon from '../../Icons'
import Sass from '../../../App.scss'
import {AppStyles} from "../../../App.style";

type RoundButtonProps = {
    icon: string,
    action: () => void,
    color: 'primary' | 'secondary' | 'success' | 'warning' | 'dark',
    size: String | num,
    disabled: boolean,
};


const RoundButton = (props: RoundButtonProps) => {
    const {icon, color, action, size, disabled} = props

    const buttonMood = (color) => {
        switch (color) {
            case 'success':
                return style.successColor
            case 'warning':
                return style.warningColor
            case 'secondary':
                return style.secondaryColor
            case 'dark':
                return style.darkColor
            case 'primary':
                return {backgroundColor:AppStyles.button_primary}
            default:
                return style.primaryColor
        }
    }

    return (
        <TouchableOpacity style={[disabled === true ? style.disableBtnOpacity : '',
            buttonMood(color),
            {height: size, width: size, borderRadius: size},
            style.Btn,
            styles.shadow]}
                          onPress={action} disabled={disabled}>
            <Icon name={icon} width={size / 2} height={size / 2}
                  fill={color === 'secondary' ? Sass.gray : Sass.white}></Icon>
        </TouchableOpacity>
    )

}

RoundButton.defaultProps = {
    color: 'primary',
    size: 40,
    disabled: false,
}
const styles = StyleSheet.create({
    shadow: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 5,
    }
})

export default RoundButton
