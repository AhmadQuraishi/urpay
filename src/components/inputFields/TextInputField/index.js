import React, {useState, useEffect} from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
  TextInput,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';
import {AppStyles} from '../../../App.style';
import Icon from '../../Icons';
import RText from '../../Typogrphy/RText';

type InputFieldProps = {
  label: string,
  name: string,
  placeholder: String,
  OnChange?: (value: string) => void,
  validation?: Boolean,
  type: 'text' | 'password' | 'number',
  icon?: String,
  validationMethod?: Boolean | ((value: string) => Boolean | {value: Boolean, errorMessage?: string}),
  initialValue?: string,
  editable?: Boolean,
  keyboardType: 'default' | 'numeric' | 'email-address',
  maxLength?: Number,
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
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
    <View style={styles().container}>
      <RText style={styles().label} text={label}></RText>
      <TextInput
        onChangeText={(text) => HandleText(name, text)}
        placeholder={placeholder}
        style={[styles(ValidValue, isFocused).InputField]}
        onFocus={() => handleFocus(true)}
        onBlur={() => handleFocus(false)}
        secureTextEntry={type === 'password' ? iconToggle : false}
        defaultValue={initialValue}
        editable={editable}
        keyboardType={keyboardType}
        maxLength={maxLength}
        returnKeyType={returnKeyType}></TextInput>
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

const styles = (isValid, isFocused) =>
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
      elevation: 2,
    },
    InputField: {
      borderColor: isFocused
        ? AppStyles.inputField_color_2
        : AppStyles.inputField_color_1,
      borderWidth: 1,
      fontSize: 14,
      borderRadius: 4,
      paddingHorizontal: 15,
      marginBottom: 10,
    },
    label: {
      fontSize: 14,
      textAlign: 'left',
      color: AppStyles.font_light,
      marginBottom: 3,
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
