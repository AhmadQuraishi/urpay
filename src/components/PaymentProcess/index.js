// @flow
import * as React from 'react';
import {Animated, Easing, Modal, TouchableOpacity, View} from 'react-native';
import style from "./style";
import {Util} from "../../util";
import Icon from "../Icons";
import {AppStyles} from "../../App.style";
import Text from "../Text";
import {Amount} from "../Amount";
import {ConfirmSlider} from "../ConfirmSlider";
import {SliderModal} from "../SliderModal";
import {PaymentProcess_ConfirmStep} from "./confirmStep";

type Props = {
    close: ()=>void,
    allowPaymentMethodSelection: boolean,
    page: 1 | 2 | 3
};


export const PaymentProcess = (props: Props) => {
    const modalRef = React.useRef();
    const {width} = Util.Functions.GetDeviceDimensions();
    const slideAnimation = React.useRef(new Animated.Value(1)).current;


    const onChange = React.useCallback(() => {
        Animated.timing(slideAnimation, {
            toValue: 2,
            duration: 250
        })
    }, [props.page]);

    const onClose = React.useCallback(() => {
        modalRef.current.onClose();
    }, []);

    return (
        <SliderModal ref={modalRef} onClose={props.close} bgColor={AppStyles.base_color_10}>
            <Animated.View
                style={{
                    transform: [{
                        translateX: slideAnimation.interpolate({
                            inputRange: [1, 2, 3],
                            outputRange: [0, 0, 0]
                        })
                    }]
                }}>
                <View style={{width: width}}>
                    <PaymentProcess_ConfirmStep onClose={onClose}/>
                </View>
            </Animated.View>
        </SliderModal>
    );
};

PaymentProcess.defaultProps = {
    allowPaymentMethodSelection: false,
}
