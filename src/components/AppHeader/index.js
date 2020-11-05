// @flow
import * as React from 'react';
import {View, TouchableOpacity, StatusBar, Animated, StyleSheet} from 'react-native';
import {hasNotch} from 'react-native-device-info';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

type Props = {
    height: number,
    statusBarColor: string | 'transparent',
    headerText: string,
    leftIcon: { icon: string, action: ()=>void, fill?: string },
    rightIcon: Array<{ icon: string, action: ()=>void, fill?: string, type?: 'text' }>,
    animateValue?: any,//used to hide the right icons on scroll,
    children?: any,
};
export const AppHeader = (props: Props): any => {
    //if we passed a child for the component
    if (props.children) {
        return (
            <View style={[style.mainContainerWithChildren]}>
                {props.children}
            </View>
        );
    } else {
        return (
            <>
                <StatusBar barStyle={'light-content'}
                           backgroundColor={`rgba(${Util.Functions.HexToRgb(AppStyles.header_txt_color_1)},0.8)`}/>
                <View
                    style={[style.mainContainerNoChildren]}>
                    {
                        typeof props.leftIcon !== 'undefined' ?
                            <TouchableOpacity style={[{flex: 1}]} onPress={props.leftIcon.action}>
                                <Icon name={props.leftIcon.icon} width={20} height={20} fill={AppStyles.header_txt_color_1}/>
                            </TouchableOpacity>
                            : <View style={{flex: 1}}/>
                    }
                    <Text type={'header-title'} style={style.headerText}>
                        {props.headerText}
                    </Text>
                    <Animated.View style={[style.right_section, {
                        opacity: props.animateValue ? props.animateValue.interpolate({
                            inputRange: [50, 100],
                            outputRange: [0.8, 0]
                        }) : 1
                    }]}>
                        <View style={style.sub_icons_container}>
                            {
                                typeof props.rightIcon !== 'undefined' ?
                                    props.rightIcon.map((icon, index) => {
                                        if (icon.type === 'text') {
                                            return (
                                                <TouchableOpacity onPress={icon.action} key={index}
                                                                  style={style.sub_icons_action}>
                                                    <Text style={style.header_subText}>{icon.icon}</Text>
                                                </TouchableOpacity>
                                            )
                                        } else {
                                            return (
                                                <TouchableOpacity onPress={icon.action} key={index}
                                                                  style={style.sub_icons_action}>
                                                    <Icon name={icon.icon} width={20} height={20}
                                                          fill={icon.fill ? icon.fill : AppStyles.header_txt_color_1}/>
                                                </TouchableOpacity>
                                            )
                                        }
                                    })
                                    : null
                            }
                        </View>
                    </Animated.View>
                </View>
            </>
        );
    }
};

AppHeader.defaultProps = {
    height: AppStyles.header_height,
    bgColor: 'color_1',
    headerTextColor: 'color_1'
};

