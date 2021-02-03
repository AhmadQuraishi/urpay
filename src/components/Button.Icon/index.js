// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Icon from '../Icons';

type Props = {
    icon: string,
    color: string,
    size: number,
    onPress: ()=>void,
    style?: any,
};
export const Button_Icon = (props: Props) => {
    return (
        <TouchableOpacity onPress={props.onPress} style={props.style} hitSlop={{top:10,bottom:10,left:10,right:10}}>
            <Icon name={props.icon} width={props.size} height={props.size} fill={props.color}/>
        </TouchableOpacity>
    );
};
