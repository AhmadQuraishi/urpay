// @flow
import * as React from 'react';
import {Animated, View, TouchableWithoutFeedback, TouchableOpacity} from 'react-native';
import style from './style';
import {BlurContainer} from '../BlurContainer';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import {Util} from '../../util';

type Props = {
    showingHeight: number,
    blurBG: number,
    bgColor: string,
    bgOpacity: number,
    withShadow: boolean,
    onStateChange: (state: 'open' | 'close')=>void
};
export const SliderModal_Expandable:* = React.forwardRef((props: Props, ref: any): * => {
    const modalRef = React.useRef(null);
    const [compHeight, setCompHeight] = React.useState(0);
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
            ], {useNativeDriver: true})
        );
    };

    //used to change the state
    const onStateChange = ({nativeEvent}): * => {
        if (nativeEvent.oldState === State.ACTIVE) {
            const openingThreshold = (compHeight * 0.3);
            //drag to top (open)
            if (nativeEvent.translationY < 0) {
                if (nativeEvent.translationY < -openingThreshold) {
                    setIsSlideEnabled(false);
                    Animated.timing(_yTranslateAnimation, {
                        toValue: -compHeight + props.showingHeight,
                        duration: 200,
                        useNativeDriver: true,
                    }).start(() => {
                        _yTranslateAnimation.extractOffset();
                        setIsSlideEnabled(true);
                    });
                } else {
                    Animated.timing(_yTranslateAnimation, {
                        toValue: 0,
                        duration: 200,
                        useNativeDriver: true,
                    }).start();
                }
            } else {
                //drag to down (close)
                _yTranslateAnimation.flattenOffset();
                setIsSlideEnabled(false);
                Animated.timing(_yTranslateAnimation, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }).start(() => {
                    setIsSlideEnabled(true);
                });

            }
        }
    };

    const onLayoutReady = ({nativeEvent}) => {
        if (compHeight > 0) {
            return;
        }
        setCompHeight(nativeEvent.layout.height);
    };


    const close = () => {
        _yTranslateAnimation.flattenOffset();
        setIsSlideEnabled(false);
        Animated.timing(_yTranslateAnimation, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => {
            setIsSlideEnabled(true);
        });
    };

    React.useImperativeHandle(ref, () => ({
        close: close
    }));

    return (
        <>
            {
                //check if the user is trying top open the modal and show blur effect
                compHeight > 0 &&
                <TouchableWithoutFeedback onPress={close} style={{width: '100%', height: '100%'}}>
                    <Animated.View style={[style.overlayContainer, {
                        transform: [{
                            translateY: _yTranslateAnimation.interpolate({
                                inputRange: [-2, 0],
                                outputRange: [0, 500],
                                extrapolate: 'clamp',
                            }),
                        }],
                        opacity: _yTranslateAnimation.interpolate({
                            inputRange: [-compHeight + props.showingHeight, 0],
                            outputRange: [1, 0],
                            extrapolate: 'clamp',
                        }),
                    }]}>
                        <BlurContainer style={{width: '100%', height: '100%'}} blurAmount={5} type={'light'}>
                            <View style={{width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)'}}/>
                        </BlurContainer>
                    </Animated.View>
                </TouchableWithoutFeedback>
            }
            <PanGestureHandler onGestureEvent={isSlideEnabled === false ? undefined : onMove()}
                               onHandlerStateChange={onStateChange}>
                <Animated.View ref={modalRef} onLayout={onLayoutReady} style={[style.mainContainer, {
                    bottom: -compHeight + props.showingHeight,
                    backgroundColor: `rgba(${Util.Functions.HexToRgb(props.bgColor || '#000')}, ${props.bgOpacity || 0.2})`,
                    transform: [{
                        translateY: compHeight && _yTranslateAnimation.interpolate({
                            inputRange: [-compHeight + (props.showingHeight - 2), compHeight - props.showingHeight],
                            outputRange: [-compHeight + (props.showingHeight - 2), compHeight - props.showingHeight],
                            extrapolate: 'clamp',
                        }),
                    }],
                }]}>
                    <View style={style.topSliderBorder}/>
                    {props.children}
                </Animated.View>
            </PanGestureHandler>
        </>
    );
});
