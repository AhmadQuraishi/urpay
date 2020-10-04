import React, {useState, useEffect} from 'react';
import {
    TouchableOpacity,
    StyleSheet,
    View,
    TextInput,
    Animated,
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
    validationMethod?: Boolean | ((value: string) => Boolean | { value: Boolean, errorMessage?: string }),
    initialValue?: string,
    editable?: Boolean,
    keyboardType: 'default' | 'numeric' | 'email-address' | 'phone-pad',
    maxLength?: Number,
    returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
    style?: any,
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

    const HandleValidation = (name, value) => {
        HandleText(name, value);
        let result = '';
        if (typeof validationMethod === 'boolean') {
            result = validationMethod;
            setValid(result);
        } else {
            result = validationMethod(value);
            setValid(result);
        }
    };

    const HandleText = (name, value) => {
        //setFieldValue(value)
        OnChange(name, value);
    };

    const ValidValue = validationType();

    return (
        <View style={[styles().container, props.style]}>
            <Text style={styles().label}>
                {props.label}
            </Text>
            <View style={{justifyContent: 'center'}}>
                {
                    keyboardType === 'phone-pad' &&
                    <Text style={styles().mobileStartCodeText}>05</Text>
                }
                <TextInput
                    onChangeText={(text) => HandleText(name, text)}
                    placeholder={placeholder}
                    style={[styles(ValidValue, isFocused, keyboardType).InputField]}
                    onFocus={() => handleFocus(true)}
                    onBlur={() => handleFocus(false)}
                    secureTextEntry={type === 'password' ? iconToggle : false}
                    defaultValue={initialValue}
                    editable={editable}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    returnKeyType={returnKeyType}/>
            </View>
            {/* <Text style={[styles().errorMessage]}>{ValidValue===false? isValid.errorMessage:''}</Text>
       */}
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

const styles = (isValid, isFocused, keyboardType) =>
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
            borderColor: isFocused
                ? AppStyles.inputField_selected_border
                : "transparent",
            shadowColor: AppStyles.inputField_selected_border,
            shadowOffset: {width: 0, height: 0},
            shadowOpacity: isFocused ? 0.5 : 0,
            shadowRadius: 5,
            color: AppStyles.inputField_selected_border,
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
        }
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
        // errorMessage:{
        //   textAlign:'left',
        //   color:AppStyles.inputField_warning
        // },
        // container:{
        //   marginTop:18,
        //   padding:1,
        //   width: '100%',
        // }
    });

export default InputField;
