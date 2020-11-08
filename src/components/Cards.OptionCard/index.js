// @flow
import * as React from 'react';
import {View, TouchableOpacity, TouchableWithoutFeedback, Animated} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import style from './style';
import Text from "../Text";
import Button from "../Button";
import Icon from "../Icons";

export type OptionCardProps = {
    onPress: ()=>void,
    icon?: { name: string, color: string, label: string, labelColor: string },
    bgColor: Array<string, string>,
    subTitle: { text: string, color: string },
    header: { text: string, color: string },
    subHeader: { text: string, color: string },
    primaryAction: { label: string, action: ()=>void, type: string },
    secondaryAction: { label: string, action: ()=>void, style: string },
    style?: *,
};
export const Cards_OptionCard = (props: OptionCardProps) => {
    return (
        <Animated.View style={props.style}>
            <TouchableWithoutFeedback onPress={props.onPress}>
                <LinearGradient colors={props.bgColor} start={{x: 0, y: 1}} end={{x: 1, y: 0}}
                                style={[style.mainContainer]}>
                    {
                        props.icon &&
                        <View style={{
                            position: 'absolute',
                            top: -1,
                            right: 15,
                            textAlign: 'center',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                            <Icon name={'Badge'} fill={'#F6B6B6'} width={40} height={40}/>
                            <Text weight={'light'} size={0} style={{fontSize:10,marginTop:5, color:'white'}}>Full Benefit</Text>
                        </View>
                    }
                    <View style={style.textContainer}>
                        <View>
                            <Text  weight={'regular'} size={5} style={[style.subTitle, {color: props.subTitle.color}]}>
                                {props.subTitle.text}
                            </Text>
                        </View>
                        <View>
                            <Text weight={'regular'} size={10} style={[style.header, {color: props.header.color}]}>
                                {props.header.text}
                            </Text>
                            <Text weight={'regular'} size={12} style={[style.subHeader, {color: props.subHeader.color}]}>
                                {props.subHeader.text}
                            </Text>
                        </View>
                        <View style={style.actionsContainer}>
                            {
                                props.secondaryAction &&
                                <TouchableOpacity onPress={props.secondaryAction.action}>
                                    <Text weight={'regular'} size={12}
                                        style={[style.secondaryAction, props.secondaryAction.style]}>{props.secondaryAction.label}</Text>
                                </TouchableOpacity>
                            }
                            {
                                props.primaryAction &&
                                <Button label={props.primaryAction.label} type={props.primaryAction.type || 'secondary'}
                                        style={style.primaryAction}
                                        action={props.primaryAction.action}/>
                            }
                        </View>
                    </View>
                </LinearGradient>
            </TouchableWithoutFeedback>
        </Animated.View>
    );
};
