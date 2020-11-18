// @flow
import * as React from 'react';
import {Animated, Easing, Modal, TouchableOpacity, View} from 'react-native';
import style from "./style";
import {Util} from "../../util";
import Text from "../Text";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";

type Props = {
    onClose: ()=>void,
    showClose?: boolean,
    bgColor: string,
};
export const SliderModal = React.forwardRef((props: Props, ref: any) => {
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const [compHeight, setCompHeight] = React.useState(0);
    const animationVar = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.timing(animationVar, {
            duration: 250,
            toValue: compHeight,
            easing: Easing.ease,
            useNativeDriver: true
        }).start();
    }, [compHeight,animationVar]);


    const onClose = React.useCallback(() => {
        Animated.timing(animationVar, {
            duration: 250,
            toValue: 0,
            useNativeDriver: true
        }).start(() => {
            props.onClose();
        });
    }, [animationVar]);

    //get modal content height and set it in the state
    const onLayoutReady = ({nativeEvent}) => {
        setCompHeight(nativeEvent.layout.height);
    }

    React.useImperativeHandle(ref, () => ({
        onClose: onClose
    }))
    return (
        <Modal visible={true} statusBarTranslucent={true} transparent={true}>
            <Animated.View style={[style.overlay, {
                opacity: animationVar.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 0.3],
                    extrapolate: 'clamp',

                })
            }]}/>
            <Animated.View onLayout={onLayoutReady} style={[style.mainContainer, {
                width: width,
                backgroundColor:props.bgColor,
                transform: [{
                    translateY: animationVar.interpolate({
                        inputRange: [0, compHeight],
                        outputRange: [compHeight, 0]
                    })
                }]
            }]}>
                {
                    props.showClose &&
                    <TouchableOpacity style={style.closeIconContainer} onPress={onClose}>
                        <Icon name={'Cancel'} width={15} height={15} fill={AppStyles.base_color_3}/>
                    </TouchableOpacity>
                }
                {props.children}
            </Animated.View>
        </Modal>
    );
});

SliderModal.defaultProps={
    bgColor:AppStyles.base_color_9
}