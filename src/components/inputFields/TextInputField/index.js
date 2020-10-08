import React, {useState, useEffect} from 'react';
import {
    TouchableOpacity,
    StyleSheet,
    View,
    TextInput,
    Platform,
    TouchableWithoutFeedback,
} from 'react-native';
import {AppStyles} from '../../../App.style';
import Icon from '../../Icons';
import RText from '../../Typogrphy/RText';
import {Util} from "../../../util";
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
        icon,
        validationMethod,
        validation,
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

    const ValidValue = validationType();
//10 digits
    return (
        <View style={[styles().container, props.style]}>
            <Text style={styles().label}>
                {props.label}
            </Text>
            <View style={{justifyContent: 'center'}} onLayout={() => { }}>
                {
                    keyboardType === 'phone-pad' && Platform.OS === 'ios'&&
                    <Text style={styles().mobileStartCodeText}>05</Text>
                }
                <TextInput
                    onChangeText={(text) => HandleText(name, text)}
                    placeholder={placeholder}
                    style={[styles(validationMessage === null, isFocused, keyboardType, props.disabled).InputField]}
                    onFocus={() => handleFocus(true)}
                    onBlur={onBlur}
                    disabled={props.disabled === true}
                    secureTextEntry={type === 'password' ? iconToggle : false}
                    defaultValue={initialValue}
                    editable={editable}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    returnKeyType={returnKeyType}/>
            </View>
            {/*{*/}
            {/*        keyboardType === 'phone-pad' && Platform.OS !== 'ios' &&*/}
            {/*        <Text style={Platform.OS==='ios'?styles().mobileStartCodeText:styles().mobileStartCodeTextAndroid}>05</Text>*/}
            {/*    }*/}
            {
                validationMessage ?
                    <Text style={[styles().errorMessage]}>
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
    StyleSheet.create({
        borderColor: {
            borderColor: isValid
                ? AppStyles.inputField_success
                : isValid == false
                    ? AppStyles.inputField_warning
                    : AppStyles.inputField_color_1,
        },
        shadow: {
            shadowColor: AppStyles.inputField_color_2,
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 6,
            elevation: 1,
        },
        InputField: {
            borderColor: isValid === false ? AppStyles.inputField_warning : isFocused
                ? AppStyles.inputField_selected_border
                : "transparent",
            shadowColor: isValid === false ? AppStyles.inputField_warning : AppStyles.inputField_selected_border,
            shadowOffset: {width: 0, height: 0},
            shadowOpacity: isFocused || isValid === false ? 0.5 : 0,
            shadowRadius: 5,
            color: AppStyles.inputField_selected_border,
            opacity: disabled === true ? 0.5 : 1,
            elevation: 5,
            borderWidth: 1,
            paddingLeft: keyboardType === 'phone-pad' ? 30 : 5,
            height: 40,
            backgroundColor: "#fff",
            fontSize: 14,
            borderRadius: 4,
            paddingHorizontal: 15,
        },
        label: {
            fontSize: Util.FontSize(13),
            textAlign: 'left',
            fontWeight: "400",
            color: AppStyles.font_light,
            marginBottom: 8,
            marginLeft: 2
        },
        mobileStartCodeText: {
            position: 'absolute',
            marginLeft: 10,
            zIndex: 2,
            color: AppStyles.font_light
        },
        mobileStartCodeTextAndroid: {
            position: 'absolute',
            marginLeft: 10,
            top:42,
            zIndex: 2,
            color: AppStyles.font_light
        },
        // icon:{
        // position:'absolute',
        // right: 10,
        // top:18,
        // flexDirection:'row',
        // justifyContent:'space-between'
        // },
        // iconMargin:{
        // marginLeft:20
        // },
        errorMessage: {
            marginTop: 5,
            marginLeft: 3,
            textAlign: 'left',
            fontWeight: "300",
            fontSize: Util.FontSize(9),
            color: AppStyles.inputField_warning
        },
        // container:{
        //   marginTop:18,
        //   padding:1,
        //   width: '100%',
        // }
    });

export default InputField;
