// @flow
import * as React from 'react';
import {View, TouchableOpacity, TouchableWithoutFeedback, Animated} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import style from './style';
import Text from "../Text";
import Button from "../Button";
import Icon from "../Icons";
import {bool} from "yup";

export type OptionCardProps = {
    onPress?: ()=>void,
    icon?: { name: string, color: string, label: string, labelColor: string },
    bgColor?: Array<string, string>,
    subTitle: { text: string, color?: string },
    header: { text: string, color?: string },
    subHeader: { text: string, color?: string },
    primaryAction: { label: string, action: ()=>void, type?: string, isDisabled?: boolean },
    secondaryAction: { label: string, action: ()=>void, style?: string, isDisabled?: boolean, },
    style?: *,
    benefitType?:string,
};
export const Cards_OptionCard = (props: OptionCardProps) => {
    console.log("here is your benefitType",props.benefitType);
    return (
        <Animated.View style={props.style}>
            <TouchableWithoutFeedback onPress={props.onPress}>
                <LinearGradient colors={props.bgColor} start={{x: 0, y: 1}} end={{x: 1, y: 0}}
                                style={[style.mainContainer]}>
                    {
                        props.icon &&
                        <View style={style.badgeContainer}>
                            <Icon name={'Badge'} fill={'#F6B6B6'} width={40} height={40}/>
                            <Text size={1} weight={'light'} style={{fontSize: 10, marginTop: 5, color: 'white'}}>
                                {props.benefitType}
                            </Text>
                        </View>
                    }
                    <View style={style.textContainer}>
                        <View>
                            <Text weight={'light'} size={3.5} style={[style.subTitle, {color: props.subTitle.color}]}>
                                {props.subTitle.text}
                            </Text>
                        </View>
                        <View>
                            <Text weight={'bold'} size={5} style={[style.header, {color: props.header.color}]}>
                                {props.header.text}
                            </Text>
                            <Text weight={'light'} size={4}
                                  style={[style.subHeader, {color: props.subHeader.color}]}>
                                {props.subHeader.text}
                            </Text>
                        </View>
                        <View style={style.actionsContainer}>
                            {
                                props.secondaryAction &&
                                <TouchableOpacity onPress={props.secondaryAction.action}
                                                  disabled={props.secondaryAction.isDisabled || false}>
                                    <Text weight={'regular'} size={6}
                                          style={[style.secondaryAction, props.secondaryAction.style]}>{props.secondaryAction.label}</Text>
                                </TouchableOpacity>
                            }
                            {
                                props.primaryAction &&
                                <Button label={props.primaryAction.label} type={props.primaryAction.type || 'secondary'}
                                        style={style.primaryAction} disabled={props.primaryAction.isDisabled || false}
                                        action={props.primaryAction.action}/>
                            }
                        </View>
                    </View>
                </LinearGradient>
            </TouchableWithoutFeedback>
        </Animated.View>
    );
};
