import React, {useState} from 'react';
import {Platform, StyleSheet, TextInput, View,} from 'react-native';
import style from './style';
import Text from "../../Text";
import {AppStyles} from "../../../App.style";
import {Util} from "../../../util";

type InputFieldProps = {
    label: string,
    name: string,
    value?: string,
    styleType: 1 | 2 | 3 | 4,
    placeholder: String,
    onChange?: (value: string) => void,
    onFocusOut: (name: string)=>void,
    onFocus: ()=>void,
    type: 'text' | 'password' | 'number',
    validationMessage: string,
    disabled?: boolean,
    initialValue?: string,
    keyboardType: 'default' | 'numeric' | 'email-address' | 'phone-pad',
    maxLength?: Number,
    returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
    style?: any,
};

const InputField = (props: InputFieldProps) => {

    const [isFocused, handleFocus] = useState(false);

    const onBlur = React.useCallback((e) => {
        if (props.form) {
            props.form.handleBlur(props.field.name)(e);
        }
        if (props.onFocusOut) {
            props.onFocusOut()
        }

        handleFocus(false);

    }, []);

    const onFocus = React.useCallback(() => {
        if (props.onFocus) {
            props.onFocus();
        }
        handleFocus(true);
    }, [])

    const handleText = React.useCallback((newValue) => {
        if (props.form) {
            props.form.handleChange(props.field.name)(newValue);
        } else {
            props.onChange(newValue);
        }
    }, []);

    const isFieldDisabled = React.useCallback(() => {
        if (props.form) {
            return props.form.isSubmitting === true;
        } else {
            return props.disabled;
        }
    }, []);


    const getInputFieldStyleFromType = () => {
        switch (props.styleType) {
            case 1:
                return ({
                    color: AppStyles.base_color_3,
                    backgroundColor: AppStyles.base_color_10,
                    shadowColor: AppStyles.supporting_color_1,
                    borderWidth: 0,
                })
            default:
                return ({
                    color: AppStyles.base_color_3,
                    backgroundColor: AppStyles.base_color_10,
                    shadowColor: AppStyles.supporting_color_1,
                    borderWidth: 0,
                })
        }
    }
    /**
     * Style input field
     * @returns {[*]}
     */
    const textInputStyle = () => {
        const result = [style.InputField, getInputFieldStyleFromType()];
        if (isFocused) {
            result.push(style.focusedInput);
        }

        if (props.disabled === true) {
            result.push(style.disabledInput);
        }

        if (props.keyboardType === 'phone-pad') {
            result.push(style.phoneInput);
        }

        if (props.form && props.form.errors && props.form.errors[props.field.name] && props.form.touched[props.field.name] === true) {
            result.push(style.borderColorInValid, style.shadowInvalid);
        }

        return result;
    }

    const getLabelStyleFromType = () => {
        switch (props.styleType) {
            case 1:
                return ({
                    color: AppStyles.base_color_3,
                })
            default:
                return ({
                    color: AppStyles.base_color_3,

                })
        }
    }

    return (
        <View style={[props.style]}>
            {
                props.label &&
                <Text size={5} weight={'regular'} style={[style.label, getLabelStyleFromType()]}>
                    {props.label}
                </Text>
            }
            <View style={{justifyContent: 'center'}}>
                <TextInput
                    value={props.field ? props.field.value : props.value}
                    onChangeText={handleText}
                    placeholder={props.placeholder}
                    style={textInputStyle()}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    secureTextEntry={props.type === 'password'}
                    defaultValue={props.initialValue}
                    editable={!isFieldDisabled()}
                    keyboardType={props.keyboardType}
                    maxLength={props.maxLength}
                    returnKeyType={props.returnKeyType}/>
                {
                    props.keyboardType === 'phone-pad' &&
                    <Text size={4}
                          style={[Platform.OS === 'ios' ? style.mobileStartCodeText : style.mobileStartCodeTextAndroid, getLabelStyleFromType()]}>
                        {Util.Constants.COUNTRY_CODE}
                    </Text>
                }
            </View>

            {
                props.form && props.form.errors && props.form.errors[props.field.name] && props.form.touched[props.field.name] === true ?
                    <Text style={[style.errorMessage]}>
                        {props.form.errors[props.field.name]}
                    </Text>
                    : props.validationMessage ?
                    <Text type={'label'} style={[style.errorMessage]}>
                        {props.validationMessage}
                    </Text>
                    : null
            }

        </View>
    );
};

InputField.defaultProps = {
    type: 'text',
    editable: true,
    styleType: 1,
    keyboardType: 'default',
    initialValue: '',
    returnKeyType: 'done',
};


export default InputField;
