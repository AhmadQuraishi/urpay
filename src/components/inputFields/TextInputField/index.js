import React, {useState} from 'react';
import {Platform, StyleSheet, TextInput, View,} from 'react-native';
import style from './style';
import Text from "../../Text";

type InputFieldProps = {
    label: string,
    name: string,
    placeholder: String,
    OnChange?: (value: string) => void,
    validation?: Boolean,
    type: 'text' | 'password' | 'number',
    icon?: String,
    disabled?: boolean,
    validationMethod?: Boolean | ((value: string) => Boolean | { value: Boolean, errorMessage?: string }),
    initialValue?: string,
    editable?: Boolean,
    keyboardType: 'default' | 'numeric' | 'email-address' | 'phone-pad',
    maxLength?: Number,
    returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
    style?: any,
    onFocusOut: (name: string)=>void,
};

const InputField = (props: InputFieldProps) => {
    const {
        label,
        name,
        type,
        OnChange,
        initialValue,
        editable,
        keyboardType,
        maxLength,
        returnKeyType,
        placeholder,
    } = props;

    const [validationMessage, setValidationMessage] = React.useState(null);

    const [FieldValue, setFieldValue] = useState(
        initialValue ? initialValue : '',
    );
    const [isValid, setValid] = React.useState('');
    const [isFocused, handleFocus] = useState(false);

    const validationType = () => {
        if (typeof isValid === 'boolean') {
            return isValid;
        }
        return isValid.value;
    };

    const onBlur = () => {
        handleFocus(false);
        if (typeof props.onFocusOut === 'function') {
            const validation = props.onFocusOut(props.name);
            setValidationMessage(validation);
        }
    }

    const HandleText = (name, value) => {
        //setFieldValue(value)
        setValidationMessage(null);
        OnChange(name, value);
    };

    const textStyle = () => {
        const result = [style.InputField];
        if (isFocused) {
            result.push(style.focusedInput);
        }

        if (props.disabled) {
            result.push(style.disabledInput);
        }

        if (props.keyboardType === 'phone-pad') {
            result.push(style.phoneInput);
        }

        return result;
    }

    const ValidValue = validationType();
    return (
        <View style={[props.style]}>
            <Text style={style.label}>
                {props.label}
            </Text>
            <View style={{justifyContent: 'center'}} onLayout={() => {
            }}>
                <TextInput
                    onChangeText={(text) => HandleText(name, text)}
                    placeholder={placeholder}
                    style={textStyle()}
                    onFocus={() => handleFocus(true)}
                    onBlur={onBlur}
                    disabled={props.disabled === true}
                    secureTextEntry={type === 'password' ? iconToggle : false}
                    defaultValue={initialValue}
                    editable={editable}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    returnKeyType={returnKeyType}/>
                {
                    keyboardType === 'phone-pad' &&
                    <Text
                        style={Platform.OS === 'ios' ? style.mobileStartCodeText : style.mobileStartCodeTextAndroid}>05</Text>
                }
            </View>

            {
                validationMessage ?
                    <Text style={[style.errorMessage]}>
                        {validationMessage}
                    </Text>
                    : null
            }

        </View>
    );
};

InputField.defaultProps = {
    label: '',
    name: '',
    type: 'text',
    editable: true,
    keyboardType: 'default',
    initialValue: '',
    validation: false,
};

const styles = (isValid, isFocused, keyboardType, disabled) =>
    StyleSheet.create({});

export default InputField;
