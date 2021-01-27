// @flow
import * as React from 'react';
import {View} from 'react-native';
import {RadioButton_Item} from './item';

type Props = {
    name: string,
    form?: any,
    field?: any,
    value?: string,
    size?: number,
    withShadow: boolean,
    options: { label: string, value: string }[],
    onChange: (id: string)=>void,
};
export const RadioButton = (props: Props) => {

    const onPress = (id: string) => {
        console.log('xxxx', id);
        if (props.form) {
            props.form.setFieldTouched(props.field.name, true);
            props.form.setFieldValue(props.field.name, id);
        } else {
            props.onChange(id);
        }
    };

    const fieldValue = () => {
        console.log('-----VALUE: ', props.field);
        return (props.field ? props.field.value : props.value);
    };
    return (
        <View style={{flexDirection: 'column'}}>
            {
                props.options.map((item) => (
                    <RadioButton_Item key={item.value} widthShadow={props.withShadow} size={props.size} isSelected={item.value === fieldValue()}
                                      label={item.label}
                                      onPress={onPress} id={item.value}/>
                ))
            }

        </View>
    );
};
