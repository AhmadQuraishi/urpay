import {
    Animated,
    LayoutChangeEvent,
    View as RNView,
    StyleProp,
    ViewStyle,
} from 'react-native';
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import SkeletonBase from '../base/skeletonBase';
export interface IViewProps {
    children?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    onLayout?: (event: LayoutChangeEvent) => void;
    fade: boolean;
}
const FadeView = ({ children, style, onLayout, fade = true }: IViewProps) => {

    const fadeAnim = useRef(new Animated.Value(1)).current;
    const fadeIn = () => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 256,
            useNativeDriver: true, // Improves performance by running on the native thread
        }).start();
    };

    const fadeOut = () => {
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 256,
            useNativeDriver: true,
        }).start();
    };

    useEffect(() => {
        fadeAnim.setValue(fade ? 1 : 0)
    }, []);

    useEffect(() => {
        if (fade) {
            fadeIn()
        } else {
            fadeOut()
        }
    }, [fadeAnim, fade])

    return (
        <Animated.View style={[{opacity: fadeAnim }, style]} onLayout={onLayout}>
            {children}
        </Animated.View>
    );
};

export default memo(FadeView);
