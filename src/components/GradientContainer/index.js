// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from '../Cards.OptionCard/style';
import LinearGradient from 'react-native-linear-gradient';


type Props = {
    style?: any,
    colors: Array<string>,
};
export const GradientContainer = (props: Props) => {
    const x = React.useRef({x: 1, y: 0}).current;
    const y = React.useRef({x: 1, y: 1}).current;
    return (
        <LinearGradient colors={props.colors} start={x} end={y}
                        style={props.style}>
            {props.children}
        </LinearGradient>
    );
};
