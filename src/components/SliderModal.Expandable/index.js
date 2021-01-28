// @flow
import * as React from 'react';
import {Animated, View, TouchableWithoutFeedback, TouchableOpacity} from 'react-native';
import style from './style';
import {BlurContainer} from '../BlurContainer';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import {Util} from '../../util';

type Props = {
    totalHeight: number,
    showingHeight: number,
    blurBG: number,
    bgColor: string,
    bgOpacity: number,
    withShadow: boolean,
    onStateChange: (state: 'open' | 'close')=>void
};
export const SliderModal_Expandable: * = React.forwardRef((props: Props, ref: any): * => {
    let {height} = Util.Functions.GetDeviceDimensions();
    const finalHeight = props.totalHeight || 350;
    const [isSlideEnabled, setIsSlideEnabled] = React.useState(true);
    const _yTranslateAnimation = React.useRef(new Animated.Value(0)).current;


    //used to track the movement
    const onMove = (): * => {
        return (
            Animated.event([
                {
                    nativeEvent: {
                        translationY: _yTranslateAnimation,
                    },
                },
            ], {
                useNativeDriver: true,
            })
        );
    };

    //used to change the state
    const onStateChange = ({nativeEvent}): * => {
        if (nativeEvent.oldState === State.ACTIVE) {
            console.log(nativeEvent);
            const openingThreshold = ((height - finalHeight) * 0.3);
            //drag to top (open)
            if (nativeEvent.translationY < 0) {
                if (nativeEvent.translationY < -openingThreshold || nativeEvent.velocityY < -500) {
                    setIsSlideEnabled(false);
                    _yTranslateAnimation.flattenOffset();
                    Animated.timing(_yTranslateAnimation, {
                        toValue: -finalHeight,
                        duration: 100,
                        useNativeDriver: true,
                    }).start(() => {
                        _yTranslateAnimation.extractOffset();
                        setIsSlideEnabled(true);
                    });
                } else {
                    Animated.timing(_yTranslateAnimation, {
                        toValue: 0,
                        duration: 100,
                        useNativeDriver: true,
                    }).start();
                }
            } else {
                //drag to down (close)
                _yTranslateAnimation.flattenOffset();
                setIsSlideEnabled(false);
                Animated.timing(_yTranslateAnimation, {
                    toValue: 0,
                    duration: 100,
                    useNativeDriver: true,
                }).start(() => {
                    setIsSlideEnabled(true);
                });

            }
        }
    };


    const close = () => {
        _yTranslateAnimation.flattenOffset();
        Animated.timing(_yTranslateAnimation, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            setIsSlideEnabled(true);
        });
    };

    const closeFromParent = () => {
        _yTranslateAnimation.flattenOffset();
        Animated.timing(_yTranslateAnimation, {
            toValue: props.showingHeight,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            setIsSlideEnabled(true);
        });
    };
    const openFromParent = () => {
        _yTranslateAnimation.flattenOffset();
        Animated.timing(_yTranslateAnimation, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            setIsSlideEnabled(true);
        });
    };

    React.useImperativeHandle(ref, () => ({
        close: closeFromParent,
        open: openFromParent,
        returnToInitial: close,
    }));

    return (
        <>
            {/*//check if the user is trying top open the modal and show blur effect*/}
            <TouchableWithoutFeedback onPress={close} style={{width: '100%', height: '100%'}}>
                <Animated.View style={[style.overlayContainer, {
                    transform: [{
                        translateY: _yTranslateAnimation.interpolate({
                            inputRange: [-2, 0],
                            outputRange: [0, height],
                            extrapolate: 'clamp',
                        }),
                    }],
                    opacity: _yTranslateAnimation.interpolate({
                        inputRange: [-finalHeight, 0],
                        outputRange: [1, 0],
                        extrapolate: 'clamp',
                    }),
                }]}>
                    <BlurContainer style={{width: '100%', height: '100%'}} blurAmount={5} type={'light'}>
                        <View style={{width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)'}}/>
                    </BlurContainer>
                </Animated.View>
            </TouchableWithoutFeedback>

            <PanGestureHandler onGestureEvent={isSlideEnabled === false ? undefined : onMove()}
                               onHandlerStateChange={onStateChange}>
                <Animated.View style={[style.mainContainer, {
                    height: height,
                    top: height - (props.showingHeight),
                    backgroundColor: `rgba(${Util.Functions.HexToRgb(props.bgColor || '#000')}, ${props.bgOpacity || 0.2})`,
                    transform: [{
                        translateY: _yTranslateAnimation.interpolate({
                            inputRange: [-finalHeight, 0, props.showingHeight],
                            outputRange: [-finalHeight, 0, props.showingHeight],
                            extrapolate: 'clamp',
                        }),
                    }],
                }]}>
                    <View style={style.topSliderBorder}/>
                    <View>
                        {props.children}
                    </View>
                </Animated.View>
            </PanGestureHandler>
        </>
    );
});
