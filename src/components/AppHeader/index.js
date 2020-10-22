// @flow
import * as React from 'react';
import {View, TouchableOpacity, StatusBar, Animated, StyleSheet} from 'react-native';
import {hasNotch} from 'react-native-device-info';
import style from './style.scss';
import {Image} from 'react-native-svg';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

type Props = {
    height: number,
    bgColor: 'color_1' | 'color_2' | string,
    statusBarColor: string | 'transparent',
    headerText: string,
    headerTextColor: 'color_1' | 'color_2' | string,
    leftIcon: { icon: string, action: ()=>void, fill?: string },
    rightIcon: Array<{ icon: string, action: ()=>void, fill?: string, type?: 'text' }>,
    animateValue?: any,//used to hide the right icons on scroll,
    children?: any,
};
export const AppHeader = (props: Props): any => {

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
                return ({color: AppStyles.font_white});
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
            <>
                <StatusBar barStyle={'light-content'} backgroundColor={`rgba(${Util.Functions.HexToRgb(AppStyles.header_bg_color_1)},0.8)`}/>
                <View
                    style={[style.mainContainerNoChildren, {
                        paddingLeft: AppStyles.page_padding,
                        paddingRight: AppStyles.page_padding
                    }, headerColorSelection(), {height: hasNotch() ? props.height + 30 : props.height}]}>
                    {
                        typeof props.leftIcon !== 'undefined' ?
                            <TouchableOpacity style={[{flex: 1}]} onPress={props.leftIcon.action}>
                                <Icon name={props.leftIcon.icon} width={20} height={20} fill={AppStyles.icon_color_1}/>
                            </TouchableOpacity>
                            : <View style={{flex: 1}}/>
                    }
                    <Text style={[headerTextColorSelection(), {fontSize: Util.Functions.FontSize(14), flex: 1, textAlign:'center'}]}>
                        {props.headerText}
                    </Text>
                    <Animated.View style={{
                        flex: 1,
                        flexDirection: 'row',
                        opacity: props.animateValue ? props.animateValue.interpolate({
                            inputRange: [50, 100],
                            outputRange: [0.8, 0]
                        }) : 1
                    }}>
                        <View style={{flex: 1, justifyContent: 'flex-end', flexDirection: 'row'}}>
                            {
                                typeof props.rightIcon !== 'undefined' ?
                                    props.rightIcon.map((icon, index) => {
                                        if (icon.type === 'text') {
                                            return (
                                                <TouchableOpacity onPress={icon.action} key={index}
                                                                  style={{marginLeft: 5, padding: 5}}>
                                                    <Text style={styles.rightIconText}>{icon.icon}</Text>
                                                </TouchableOpacity>
                                            )
                                        } else {
                                            return (
                                                <TouchableOpacity onPress={icon.action} key={index}
                                                                  style={{marginLeft: 5, padding: 5}}>
                                                    <Icon name={icon.icon} width={20} height={20}
                                                          fill={icon.fill ? icon.fill : AppStyles.icon_color_1}/>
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


const styles = StyleSheet.create({
    rightIconText: {
        fontSize: Util.Functions.FontSize(10),
        color: AppStyles.font_white
    }
});
