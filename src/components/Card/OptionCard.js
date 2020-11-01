// @flow 
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import style from './OptionCard.style';
import Text from "../Text";
import Button from "../Button";

type Props = {
    onPress: ()=>void,
    bgColor: Array<string, string>,
    subTitle: { text: string, color: string },
    header: { text: string, color: string },
    subHeader: { text: string, color: string },
    primaryAction: { label: string, action: ()=>void, type: string },
    secondaryAction: { label: string, action: ()=>void, style: string },
    style?: *,
};
export const OptionCard = (props: Props) => {
    return (
        <LinearGradient colors={props.bgColor} start={{x: 0, y: 1}} end={{x: 1, y: 0}}
                        style={[style.mainContainer, props.style]}>
            <View style={style.textContainer}>
                <View>
                    <Text weight={'light'} style={[style.subTitle, {color: props.subTitle.color}]}>
                        {props.subTitle.text}
                    </Text>
                </View>
                <View>
                    <Text weight={'bold'} style={[style.header, {color: props.header.color}]}>
                        {props.header.text}
                    </Text>
                    <Text style={[style.subHeader, {color: props.subHeader.color}]}>
                        {props.subHeader.text}
                    </Text>
                </View>
                <View style={style.actionsContainer}>
                    <TouchableOpacity onPress={props.secondaryAction.action}>
                        <Text
                            style={[style.secondaryAction, props.secondaryAction.style]}>{props.secondaryAction.label}</Text>
                    </TouchableOpacity>
                    <Button label={props.primaryAction.label} type={props.primaryAction.type || 'secondary'}
                            style={style.primaryAction}
                            action={props.primaryAction.action}/>
                </View>
            </View>
        </LinearGradient>
    );
};