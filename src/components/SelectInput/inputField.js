// @flow
import * as React from 'react';
import {View, TouchableWithoutFeedback} from 'react-native';
import style from './style';
import Text from '../Text';


type Props = {
    label: string,
    value: string,
    onPress: ()=>void,
};
export const _InputField = (props: Props) => {
    return (
        <TouchableWithoutFeedback onPress={props.onPress}>
            <View style={style.inputContainer}>
                <Text type={'label'} style={[style.inputLabel, props.value ? style.inputLabelActive : []]}>
                    {props.label || 'Select'}
                </Text>
                {props.value && <Text style={style.inputValue}>{props.value}</Text>}
            </View>
        </TouchableWithoutFeedback>
    );
};
