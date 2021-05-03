// @flow
import * as React from 'react';
import {Animated, View} from 'react-native';
import style from './indicator.style';
import {Util} from '../../util';

type Props = {
    width: number,
    indicatorColor: string,
    animationVar: any,
    length: number,
};
export const Indicator = (props: Props): * => {
    return (
        <View style={style.mainContainer}>
            {
                new Array(props.length).fill(null).map((_, index) => {
                    return (
                        <Animated.View key={index} style={[style.item, {
                            height: 5,
                            opacity: props.animationVar.interpolate({
                                inputRange: new Array(props.length).fill(null).map((_, inputIndex) => {
                                    return (inputIndex * props.width);
                                }),
                                outputRange: new Array(props.length).fill(null).map((_, subIndex) => {
                                    if (subIndex === index) {
                                        return 1;
                                    } else {
                                        return 0.5;
                                    }
                                }),
                            }),
                            width: props.animationVar.interpolate({
                                inputRange: new Array(props.length).fill(null).map((_, inputIndex) => {
                                    return (inputIndex * props.width);
                                }),
                                outputRange: new Array(props.length).fill(null).map((_, subIndex) => {
                                    if (subIndex === index) {
                                        return 30;
                                    } else {
                                        return 5;
                                    }
                                }),
                                extrapolate: 'clamp',
                            }),
                        }]}/>);
                })
            }
        </View>
    );
};
