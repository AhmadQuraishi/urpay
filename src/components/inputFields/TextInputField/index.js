// @flow
import React, {useState} from 'react';
import {Platform, StyleSheet, Animated, TextInput, View, TouchableOpacity} from 'react-native';
import style from './style';
import Text from '../../Text';
import {AppStyles} from '../../../App.style';
import {Util} from '../../../util';
import {FieldLabelStyle, GetMainFieldType, SharedStyles, StyleFieldBasedOnProps} from '../_sharedStyle';
import Icon from '../../Icons';

type InputFieldProps = {
    forwardRef?: any,//this will be used to get the ref from parent
    nextAutoSelectedRef?: any,//this will be used to auto select the next ref
    label: string,
    name: string,
    form?: any,
    field?: any,
    value?: string,
    styleType: 1 | 2 | 3 | 4,
    multiline?: boolean,
    numberOfLines?: number,
    cursorColor?:string,
    /*it will return if the field is valid and the formatted string,
    in case of invalid(false) we don't have to update currentInputValue
    */
    fieldFormatter?: (value: string, prevValue: string)=>string | false,
    blurOnSubmit?: boolean,
    placeholder: String,
    onChange?: (value: string) => void,
    onFocusOut: (name: string)=>void,
    onFocus: ()=>void,
    onSubmitEditing?: ()=>void,
    type: 'text' | 'password' | 'number',
    validationMessage: string,
    disabled?: boolean,
    initialValue?: string,
    keyboardType: 'default' | 'numeric' | 'email-address' | 'phone-pad' | 'number-pad',
    maxLength?: Number,
    returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
    style?: any,
    inputFieldStyle?: any,
};

const InputField = (props: InputFieldProps): * => {
    const [isFocused, handleFocus] = useState(false);
    const currentInputValue = React.useRef('');
    const [password, setPassword] = useState(false);
    const [icon, setIcon] = useState(null);


    React.useEffect(() => {
        if (props.type === 'password') {
            setPassword(true);
            setIcon('ShowPassword');

        }
    }, []);

    const actionPass = () => {
        setPassword(!password);
        if (icon === 'ShowPassword') {
            setIcon('HidePassword');
        } else {
            setIcon('ShowPassword');
        }

    };


    const onBlur = React.useCallback((e) => {
        if (props.form) {
            props.form.handleBlur(props.field.name)(e);
        }
        if (props.onFocusOut) {
            props.onFocusOut();
        }

        handleFocus(false);

    }, []);

    const onFocus = React.useCallback(() => {
        if (props.onFocus) {
            props.onFocus();
        }
        handleFocus(true);
    }, []);

    const handleText = React.useCallback((newValue) => {
        const hasFormat = typeof props.fieldFormatter === 'function';
        let formattedValue;
        //check if we have formatted function
        if (hasFormat) {
            formattedValue = props.fieldFormatter(newValue, currentInputValue.current);
            //check if the input value is correct if not return the previous value;
            if (formattedValue === false) {
                return currentInputValue.current;
            }
        } else {
            formattedValue = newValue;
        }

        if (props.form) {
            props.form.handleChange(props.field.name)(formattedValue);
        } else {
            props.onChange(formattedValue);
        }
        currentInputValue.current = newValue;
    }, [props.fieldFormatter]);

    const isFieldDisabled = React.useCallback(() => {
        if (props.form) {
            return props.form.isSubmitting === true || props.disabled === true;
        } else {
            return props.disabled;
        }
    }, [props.form, props.disabled]);


    /**
     * Style input field
     * @returns {[*]}
     */
    const textInputStyle = () => {
        const isInvalid = props.form && props.form.errors && props.form.errors[props.field.name] && (props.form.touched[props.field.name] === true || props.form.submitCount > 0);
        const isPhoneField = false;
        return StyleFieldBasedOnProps(isFocused, props.styleType, isInvalid, isPhoneField, props.disabled === true);
    };

    const getLabelStyleFromType = () => {
        return FieldLabelStyle(props.styleType);
    };

    const fieldValue = () => {
        return (props.field ? props.field.value : props.value);
    };

    const onSubmitEditing = () => {
        if (typeof props.nextAutoSelectedRef?.current?.focus === 'function') {
            props.nextAutoSelectedRef.current.focus();
        }
        if (typeof props.onSubmitEditing === 'function') {
            props.onSubmitEditing();
        }
    };
    /* Fill 1 */


    return (
        <Animated.View style={[props.style]}>
            {
                props.label &&
                <Text size={5} weight={'regular'} style={[SharedStyles.label, getLabelStyleFromType()]}>
                    {props.label}
                </Text>
            }
            <View style={{justifyContent: 'center'}}>
                <TextInput
                    allowFontScaling={false}
                    ref={props.forwardRef}
                    value={fieldValue()}
                    onChangeText={handleText}
                    placeholder={props.placeholder}
                    style={[textInputStyle(), props.inputFieldStyle]}
                    placeholderTextColor={AppStyles.base_color_7}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    onSubmitEditing={onSubmitEditing}
                    blurOnSubmit={props.blurOnSubmit}
                    multiline={props.multiline}
                    numberOfLines={props.numberOfLines}
                    secureTextEntry={props.type.password === true}
                    defaultValue={props.initialValue}
                    editable={!isFieldDisabled()}
                    keyboardType={props.keyboardType}
                    maxLength={props.maxLength}
                    selectionColor={props.cursorColor || AppStyles.primary_color_3}
                    returnKeyType={props.returnKeyType}/>
                {props.type === 'password' ? <TouchableOpacity onPress={actionPass} style={style.iconContainer}>
                    <Icon name={`${icon}`} height={20} width={20} fill={AppStyles.primary_color_3}/>
                </TouchableOpacity> : null}
            </View>

            {
                props.form && props.form.errors && props.form.errors[props.field.name] && (props.form.touched[props.field.name] === true || props.form.submitCount > 0) ?
                    <Text size={3} weight={'light'} style={[SharedStyles.errorMessage]}>
                        {props.form.errors[props.field.name]}
                    </Text>
                    : props.validationMessage ?
                    <Text size={3} weight={'light'} style={[SharedStyles.errorMessage]}>
                        {props.validationMessage}
                    </Text>
                    : null
            }

        </Animated.View>
    );
};

InputField.defaultProps = {
    type: 'text',
    editable: true,
    styleType: 1,
    keyboardType: 'default',
    initialValue: '',
    returnKeyType: 'done',
    multiline: false,
    numberOfLines: 1,
    blurOnSubmit: true,
};


export default InputField;
