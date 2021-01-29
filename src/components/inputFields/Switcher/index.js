// @flow
import React, {useEffect} from 'react';
import {Switch, StyleSheet} from 'react-native';
import {AppStyles} from '../../../App.style';


type Props = {
    name?: string,
    form?: any,
    field?: any,
    style?: object,
    value: Boolean,
    upperFunction: ()=>void
}


const Switcher = (props: Props) => {
    const {style, value} = props;


    const onChange = (value) => {
        if (props.form) {
            props.form.handleChange(props.field.name)(value === true ? 'true' : 'false');
        } else {
            props.upperFunction(value);
        }
    };


    const currentValue = () => {
        return (props.field ? props.field.value === 'true' : props.value);
    };

    const isFieldDisabled = () => {
        if (props.form) {
            return props.form.isSubmitting === true;
        } else {
            return props.disabled === true;
        }
    };

    return (
        <Switch
            style={[style, styles.switch]} disabled={isFieldDisabled()}
            trackColor={{false: AppStyles.base_color_8, true: AppStyles.primary_color_2}}
            thumbColor={AppStyles.base_color_10}
            ios_backgroundColor={AppStyles.base_color_7}
            onValueChange={onChange}
            value={currentValue()}
        />);
};
Switcher.defaultProps = {
    style: {},
    value: false,
    upperFunction: (value) => console.log(value),
};


const styles = StyleSheet.create({
    switch: {
        transform: [
            {scale: 1},
        ],
    },
});
export default Switcher;
