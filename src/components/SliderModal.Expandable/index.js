// @flow
import * as React from 'react';
import {Animated, View} from 'react-native';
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
export const SliderModal_Expandable = (props: Props) => {
    const modalRef = React.useRef(null);
    const [compHeight, setCompHeight] = React.useState(0);
    const [isSlideEnabled, setIsSlideEnabled] = React.useState(true);
    const _yTranslateAnimation = React.useRef(new Animated.Value(0)).current;
    const [isOpening, setIsOpening] = React.useState(false);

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
        //enable blur effect as overlay
        if (nativeEvent.state === State.ACTIVE) {
            setIsOpening(true);
        }
        if (nativeEvent.oldState === State.ACTIVE) {
            const openingThreshold = (compHeight * 0.3);
            //drag to top (open)
            if (nativeEvent.translationY < 0) {
                if (nativeEvent.translationY < -openingThreshold) {
                    setIsSlideEnabled(false);
                    Animated.spring(_yTranslateAnimation, {
                        toValue: -compHeight + props.showingHeight,
                        useNativeDriver: true,
                    }).start(() => {
                        _yTranslateAnimation.extractOffset();
                        setIsSlideEnabled(true);
                    });
                } else {
                    Animated.spring(_yTranslateAnimation, {
                        toValue: 0,
                        useNativeDriver: true,
                    }).start(() => {
                        //disable blur effect as overlay
                        setIsOpening(false);
                    });
                }
            } else {
                //drag to down (close)
                _yTranslateAnimation.flattenOffset();
                setIsSlideEnabled(false);
                Animated.spring(_yTranslateAnimation, {
                    toValue: 0,
                    useNativeDriver: true,
                }).start(() => {
                    setIsSlideEnabled(true);
                    //disable blur effect as overlay
                    setIsOpening(false);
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
    return (
        <>
            {
                //check if the user is trying top open the modal and show blur effect
                compHeight > 0 && isOpening === true &&
                <Animated.View style={{
                    position: 'absolute',
                    backgroundColor: 'transparent',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: _yTranslateAnimation.interpolate({
                        inputRange: [-compHeight + props.showingHeight, 0],
                        outputRange: [1, 0],
                        extrapolate: 'clamp',
                    }),
                }}>
                    <BlurContainer style={{
                        width: '100%',
                        height: '100%',
                    }} blurAmount={10}
                                   type={'light'}/>
                </Animated.View>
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
                    <BlurContainer blurAmount={typeof props.blurBG === 'number' ? props.blurBG : 0}>
                        <View style={style.topSliderBorder}/>
                        {props.children}
                    </BlurContainer>
                </Animated.View>
            </PanGestureHandler>
        </>
    );
};
