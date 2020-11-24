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
    heightSizes?: Array<number>,
    selectedHeightIndex: number,//index start from 1
};
export const SliderModal: any = React.forwardRef((props: Props, ref: any): any => {
    const {width} = Util.Functions.GetDeviceDimensions();
    const animationVar = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        if (props.selectedHeightIndex === 0) {
            Animated.timing(animationVar, {
                duration: 300,
                toValue: 0,
                useNativeDriver: false
            }).start();
        } else {
            Animated.spring(animationVar, {
                toValue: props.selectedHeightIndex,
                useNativeDriver: false
            }).start();
        }
    }, [props.selectedHeightIndex]);


    const onClose = React.useCallback(() => {
        Animated.timing(animationVar, {
            duration: 300,
            toValue: 0,
            useNativeDriver: false
        }).start(() => {
            props.onClose();
        });
    }, []);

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
            <Animated.View style={[style.mainContainer, {
                width: width,
                height: animationVar.interpolate({
                    inputRange: [0, ...props.heightSizes.map((h, index) => (index + 1))],
                    outputRange: [0, ...props.heightSizes.map((h, index) => (h))]
                }),
                backgroundColor: props.bgColor,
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

SliderModal.defaultProps = {
    bgColor: AppStyles.base_color_9,
    selectedHeightIndex: 0,
}
