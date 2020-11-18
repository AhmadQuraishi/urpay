// @flow
import * as React from 'react';
import {Animated, View, Easing} from "react-native";
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import style from './style';
import Text from "../Text";
import {AppStyles} from "../../App.style";


type Props = {
    placeholder: string,
    dragBgColor: string,
    bgColor: stting,
    onConfirm: ()=>void,
};

export const ConfirmSlider = (props: Props) => {
    const [compWidth, setCompWidth] = React.useState(0);
    const buttonWidth = React.useRef(70).current;
    const _xTranslateAnimation = React.useRef(new Animated.Value(0)).current;

    //used to track the movement
    const onMove = () => {
        return (
            Animated.event([
                {
                    nativeEvent: {
                        translationX: _xTranslateAnimation
                    }
                }
            ], (x) => {
                console.log('aaa', x)
            })
        )
    }

    //used to change the state
    const onStateChange = ({nativeEvent}) => {
        if (nativeEvent.oldState === State.ACTIVE) {
            console.log('xx', nativeEvent);
            const confirmRange = compWidth * 0.6;
            if (nativeEvent.translationX < -confirmRange) {
                Animated.timing(_xTranslateAnimation, {
                    toValue: -compWidth,
                    duration: 200,
                    easing: Easing.ease
                }).start(() => {
                    props.onConfirm();
                });
            } else {
                Animated.timing(_xTranslateAnimation, {
                    toValue: 0,
                    duration: 200,
                    easing: Easing.ease
                }).start();
            }
        }
    }

    const onLayoutReady = ({nativeEvent}) => {
        setCompWidth(nativeEvent.layout.width);
    }


    return (
        <View onLayout={onLayoutReady} style={{width: '100%', alignItems: 'flex-end'}}>
            <Animated.View style={[style.mainContainer, {
                backgroundColor: props.bgColor,
                width: _xTranslateAnimation.interpolate({
                    inputRange: [0, compWidth],
                    outputRange: [compWidth, 0],
                    extrapolate: 'clamp',
                })
            }]}>
                <Text size={4} weight={'light'} numberOfLines={1} ellipsizeMode={'head'}
                      style={{color: AppStyles.base_color_4, position: 'absolute', right: 20}}>
                    Swipe To Confirm
                </Text>
                <PanGestureHandler onGestureEvent={onMove()} onHandlerStateChange={onStateChange}>
                    <Animated.View style={{
                        width: buttonWidth,
                        height: '100%',
                        backgroundColor: props.dragBgColor,
                        borderRadius: 50,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                        <Text size={6} style={{color: '#fff'}} weight={'regular'}>||</Text>
                    </Animated.View>
                </PanGestureHandler>
            </Animated.View>
        </View>
    );
};

ConfirmSlider.defaultProps = {
    dragBgColor: AppStyles.primary_color_2,
    bgColor: AppStyles.base_color_10,
}
