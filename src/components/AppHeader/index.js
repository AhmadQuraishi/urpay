// @flow
import * as React from 'react';
import {View, TouchableOpacity, StatusBar} from 'react-native';
import {hasNotch} from 'react-native-device-info';
import style from './style.scss';
import {Image} from 'react-native-svg';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from "../../App.style";

type Props = {
    height: number,
    bgColor: 'color_1' | 'color_2' | string,
    headerText: string,
    headerTextColor: 'color_1' | 'color_2' | string,
    leftIcon: { icon: string, action: ()=>void, fill: string },
    rightIcon: Array<{ icon: string, action: ()=>void, fill: string }>
};
export const AppHeader = (props: Props) => {

    const headerColorSelection = () => {
        switch (props.bgColor) {
            case 'color_1':
                return ({backgroundColor: AppStyles.header_bg_color_1});
            case 'color_2':
                return ({backgroundColor: AppStyles.header_bg_color_2});
            default:
                return ({backgroundColor: props.bgColor});
        }
    };

    const headerTextColorSelection = () => {
        switch (props.headerTextColor) {
            case 'color_1':
                return ({color: AppStyles.font_light});
            case 'color_2':
                return ({color: AppStyles.font_dark});
            default:
                return ({color: props.headerTextColor});
        }
    };

    //if we passed a child for the component
    if (props.children) {
        return (
            <View style={[style.mainContainer, headerColorSelection()]}>
                {props.children}
            </View>
        );
    } else {
        return (
            <View
                style={[style.mainContainerNoChildren, headerColorSelection(), {height: hasNotch() ? props.height + 30 : props.height}]}>
                {
                    typeof props.leftIcon !== 'undefined' ?
                        <TouchableOpacity onPress={props.leftIcon.action}>
                            <Icon name={props.leftIcon.icon} width={20} height={20} fill={AppStyles.icon_color_1}/>
                        </TouchableOpacity>
                        : <View/>
                }
                <Text
                    style={headerTextColorSelection()}>{props.headerText}</Text>
                {
                    typeof props.rightIcon !== 'undefined' ?
                        props.rightIcon.map((icon, index) => {
                            return (
                                <TouchableOpacity onPress={icon.action} key={index}>
                                    <Icon name={icon.icon} width={20} height={20}
                                          fill={icon.fill ? icon.fill : AppStyles.icon_color_1}/>
                                </TouchableOpacity>
                            )
                        })
                        : <View/>
                }
            </View>
        );
    }
};

AppHeader.defaultProps = {
    height: AppStyles.header_height,
    bgColor: 'color_1',
    headerTextColor: 'color_1'
};
