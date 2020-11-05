import React from 'react'
import {ActivityIndicator, TouchableOpacity} from 'react-native'
import style from './style';
import {AppStyles} from "../../App.style";
import Text from "../Text";

export type ButtonProps = {
    type: 'primary' | 'secondary' | 'tertiary',
    label: string,
    style: *,
    loading: boolean,
    disabled: boolean,
    action: () => void,
};

const Button = (props: ButtonProps) => {

    const setBtStyle = () => {
        switch (props.type) {
            case 'primary':
                return style.primaryContainer;
            case 'secondary':
                return style.secondaryContainer;
            case 'tertiary':
                return style.tertiaryContainer;
            default:
                return style.primaryContainer;
        }
    }

    const setTextColor = () => {
        switch (props.type) {
            case 'primary':
                return AppStyles.btn_text_color_1;
            case 'secondary':
                return AppStyles.btn_text_color_2;
            case 'tertiary':
                return AppStyles.btn_text_color_3;
        }
    }

    return (
        <TouchableOpacity style={[style.mainContainer, setBtStyle(),props.style]}
                          onPress={props.action} disabled={props.disabled}>
            {
                props.loading ? <ActivityIndicator color={setTextColor()}/>
                    :
                    <Text type={'button'}  style={[{color: setTextColor()}]}>
                        {props.label}
                    </Text>
            }
        </TouchableOpacity>
    )

}

Button.defaultProps = {
    type: 'primary',
    disabled: false,
    loading: false,
}


export default Button
