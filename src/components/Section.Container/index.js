// @flow
import * as React from 'react';
import {Dimensions, Animated, View, Modal, TouchableWithoutFeedback, Easing} from 'react-native';
import style from './style';
import LinearGradient from 'react-native-linear-gradient';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {GradientContainer} from '../GradientContainer';
import {CircleIconView} from '../CircleIconView';
import Card from '../Card';
import {BlurContainer} from '../BlurContainer';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Actions} from './actions';


export type Section_ContainerProps = {
    title: string,
    status: string,
    amount: string,
    currency: string,
    style?: any,
    actions: { label: string, icon: string, iconColor: string, action(): void, } [],
    icon: {
        type: 'icon' | 'text' | 'img',
        size: number,
        bg?: string,
        icon?: { name: string, color: string },
        label?: string,
        withShadow: boolean,
        style?: any,
        type2?: 'icon' | 'text' | 'img',
        icon2?: { name: string, color: string },
        label2?: string,
        bg2?: string,
    }
};

export const Section_Container = (props: Section_ContainerProps) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const openCloseAnimationRef = React.useRef(new Animated.Value(0)).current;
    const itemRef = React.useRef();
    const windowWidth = Dimensions.get('window').width;
    const position = React.useRef<{ x: number, y: number }>();


    const onItemOpen = () => {
        console.log('OPEN: ', itemRef);
        itemRef.current.measure((x, y, width, height, pageX, pageY) => {
            console.log(x, y, width, height, pageX, pageY);
            position.current = {x: pageX, y: pageY};
            setIsOpen(true);
            onModalOpen();
        });
    };

    const onModalOpen = () => {
        openCloseAnimationRef.setValue(0);
        Animated.timing(openCloseAnimationRef, {
            toValue: 1,
            duration: 250,
            easing: Easing.elastic(1),
            useNativeDriver: true,
        }).start();
    };

    const onModalClose = () => {
        openCloseAnimationRef.setValue(1);
        Animated.timing(openCloseAnimationRef, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            setIsOpen(false);
        });
    };

    return (
        <>
            <Card setRef={(ref) => itemRef.current = ref} style={[style.mainContainer, props.style]}
                  onPress={onItemOpen}>
                <CircleIconView type={props.icon.type} size={(54 / 375) * windowWidth}
                                withShadow={props.icon.withShadow}
                                label2={props.icon.label2}
                                type2={props.icon.type2}
                                bg2={props.icon.bg2}
                                icon2={props.icon.icon2}
                                label={props.icon.label}
                                style={props.icon.style}
                                icon={props.icon.icon}
                                bg={props.icon.bg}/>

                <View style={style.info}>
                    <Text weight={'bold'} numberOfLines={1} size={4} style={style.name}>{props.title}</Text>
                    <Text weight={'regular'} numberOfLines={1} size={2} style={style.status}>{props.status}</Text>
                    <View style={style.amountSection}>
                        <Text weight={'bold'} size={4} style={style.amount}>{props.amount}</Text>
                        <Text weight={'regular'} size={1.5} style={style.currency}> {props.currency}</Text>
                    </View>
                </View>
            </Card>
            <Modal visible={isOpen} transparent={true}>
                <BlurContainer type={'dark'} blurAmount={1}>
                    <View style={{height: '100%', alignItems: 'center'}}>
                        <TouchableWithoutFeedback onPress={onModalClose}>
                            <View style={style.touchableContainer}/>
                        </TouchableWithoutFeedback>
                        {
                            isOpen === true &&
                            <Animated.View style={[style.modalContainer, {
                                top: position.current.y,
                                overflow: 'hidden',
                                transform: [
                                    {
                                        scale: openCloseAnimationRef.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [0, 1],
                                        }),
                                    },
                                ],
                            }]}>
                                <Actions {...props}/>
                            </Animated.View>
                        }
                    </View>
                </BlurContainer>
            </Modal>
        </>
    );
};
