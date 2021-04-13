// @flow
import React from 'react';
import {ActivityIndicator, TouchableOpacity, View} from 'react-native';
import style from './style';
import {AppStyles} from '../../App.style';
import Text from '../Text';
import Icon from '../Icons';

export type ButtonProps = {
    key?: any,
    type?: 'primary' | 'secondary' | 'tertiary' | 'quaternary',
    label: string,
    style: *,
    fontStyle?: *,
    loading?: boolean,
    disabled?: boolean,
    action: () => void,
    icon: string,
    iconFill: string,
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
                case 'quaternary':
                    return style.quaternaryContainer;
                default:
                    return style.primaryContainer;
            }
        };

        const setTextColor = () => {
            switch (props.type) {
                case 'primary':
                    return AppStyles.base_color_10;
                case 'secondary':
                    return AppStyles.base_color_10;
                case 'tertiary':
                    return AppStyles.primary_color_2;
                case 'quaternary':
                    return AppStyles.base_color_10;
            }
        };

        return (
            <TouchableOpacity
                style={[style.mainContainer, setBtStyle(), props.disabled === true ? style.disabled : null, props.style]}
                onPress={props.action} disabled={props.disabled}>
                {
                    props.loading ? <ActivityIndicator color={setTextColor()}/>
                        : <View style={style.mainContent}>
                            {props.icon ? <Icon name={props.icon} width={18} height={18}
                                                fill={props.iconFill || AppStyles.base_color_8}/> : null}
                            <Text weight={props.type === 'primary' ? 'bold' : 'regular'} size={props.type === 'primary' ? 7 : 6}
                                  style={[{color: setTextColor()}, props.fontStyle]}>
                                {props.label}
                            </Text>
                        </View>
                }
            </TouchableOpacity>
        );

    }
;

Button.defaultProps = {
    type: 'primary',
    disabled: false,
    loading: false,
};


export default Button;
