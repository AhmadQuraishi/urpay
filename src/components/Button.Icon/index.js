// @flow
import * as React from 'react';
import {Animated, TouchableOpacity} from 'react-native';
import Icon from '../Icons';

type Props = {
    icon: string,
    color: string,
    size: number,
    onPress: ()=>void,
    style?: any,
};
export const Button_Icon = (props: Props): * => {
    return (
        <Animated.View style={props.style}>
            <TouchableOpacity onPress={props.onPress}
                              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                <Icon name={props.icon} width={props.size} height={props.size} fill={props.color}/>
            </TouchableOpacity>
        </Animated.View>
    );
};
