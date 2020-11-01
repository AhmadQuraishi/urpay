import React from 'react'
import {ActivityIndicator, Text, TouchableOpacity} from 'react-native'
import style from './style';
import {AppStyles} from "../../App.style";

type ButtonProps = {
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
                return AppStyles.cta_primary_color_text;
            case 'secondary':
                return AppStyles.cta_secondary_color_text;
            case 'tertiary':
                return AppStyles.cta_tertiary_color_text;
        }
    }

    return (
        <TouchableOpacity style={[style.mainContainer, setBtStyle(),props.style]}
                          onPress={props.action} disabled={props.disabled}>
            {
                props.loading ? <ActivityIndicator color={setTextColor()}/>
                    :
                    <Text style={[{color: setTextColor()}]}>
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
