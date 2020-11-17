// @flow
import * as React from 'react';
import {Animated, Easing, Modal, View} from 'react-native';
import style from "./style";
import {Util} from "../../util";

type Props = {};
type State = {};

export const PaymentProcess = () => {
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const modalHeight = height * 0.8;
    const animationVar = new Animated.Value(0);

    React.useEffect(() => {
        Animated.timing(animationVar, {
            duration: 250,
            toValue: 1,
            easing: Easing.ease,
            useNativeDriver: true
        }).start();
    }, []);

    const onClose = React.useCallback(() => {
        Animated.timing(animationVar, {
            duration: 250,
            toValue: 0,
            useNativeDriver: true
        }).start(() => {
            props.close();
        });
    }, []);

    return (
        <Modal visible={true} statusBarTranslucent={true} transparent={true}>
            <Animated.View style={[style.mainContainer, {
                height: modalHeight,
                width: width,
                transform: [{
                    translateY: animationVar.interpolate({
                        inputRange: [0, 1],
                        outputRange: [modalHeight, 0]
                    })
                }]
            }]}>

            </Animated.View>
        </Modal>
    );
};
