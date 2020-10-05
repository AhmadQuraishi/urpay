import React, {useState, useEffect} from 'react'
import {TouchableOpacity, StyleSheet, Text, View, TextInput, Animated, TouchableWithoutFeedback} from 'react-native'
import {AppStyles} from '../../../App.style';
import Icon from '../../Icons'


type InputFieldProps = {
    label: string,
    name: string,
    OnChange?: (value: string) => void,
    validation?: Boolean,
    type: 'text' | 'password' | 'number',
    icon?: String,
    validationMethod?: Boolean | (value: string) => Boolean | { value: Boolean, errorMessage?: string },
    initialValue?: string,
    editable?: Boolean,
    keyboardType: 'default' | 'numeric' | 'email-address',
    maxLength?: Number,
    returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,

};


const InputField = (props: InputFieldProps) => {

    const {
        label, name, type, icon, validationMethod, validation, OnChange
        , initialValue, editable, keyboardType, maxLength, returnKeyType
    } = props

    const [FieldValue, setFieldValue] = useState(initialValue ? initialValue : "");
    const [isValid, setValid] = React.useState("")
    const [isFocused, handleFocus] = useState(false)
    const [iconToggle, setIconToggle] = useState(true)
    const inputRef = React.useRef();
    let _labelAnitmation = new Animated.Value(FieldValue === '' ? 0 : 1);


    useEffect(() => {

        Animated.timing(_labelAnitmation, {
            toValue: (isFocused || FieldValue !== '') ? 1 : 0,
            duration: 300,
            useNativeDriver: false
        }).start();
    }, [isFocused]);


    const validationType = () => {
        if (typeof isValid === 'boolean') {
            return isValid
        }
        return isValid.value
    }


    const labelStyle = {
        position: 'absolute',
        left: 2,
        top: _labelAnitmation.interpolate({
            inputRange: [0, 1],
            outputRange: [14, -10],
        }),
    }

    const HandleValidation = (name, value) => {
        HandleText(name, value)
        let result = ''
        if (typeof validationMethod === 'boolean') {
            result = validationMethod
            setValid(result)
        } else {
            result = validationMethod(value)
            setValid(result)
        }

    }


    const HandleText = (name, value) => {
        setFieldValue(value)
        OnChange(name, value)

    }

    const ValidValue = validationType()


    return (
        <View style={styles().container}>
            {validation ?
                <View>
                    <Animated.Text style={[labelStyle, styles().label]}>{label}</Animated.Text>
                    <View style={styles().icon}>
                        <Icon name={ValidValue === true ? 'circleCheck' : ValidValue === false ? 'alert' : ''}
                              width={20} height={20}
                              fill={ValidValue === true ? AppStyles.inputField_success : AppStyles.inputField_warning}/>
                        <TouchableOpacity activeOpacity={1.0} onPress={() => console.log('click')}>
                            <View>
                                <Icon name={icon ? icon : ''} width={20} height={20}
                                      fill={AppStyles.inputField_color_1} style={styles().iconMargin}/>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <TextInput
                        onChangeText={text => HandleValidation(name, text)} ref={inputRef}
                        style={[styles(ValidValue).borderColor, styles().InputField]} onFocus={() => handleFocus(true)}
                        onBlur={() => handleFocus(false)} secureTextEntry={type === 'password' ? iconToggle : false}
                        defaultValue={initialValue} editable={editable} keyboardType={keyboardType}
                        maxLength={maxLength} returnKeyType={returnKeyType}></TextInput>
                    <Text style={[styles().errorMessage]}>{ValidValue === false ? isValid.errorMessage : ''}</Text>
                </View>
                :
                <View>
                    <Animated.Text style={[labelStyle, styles().label]}>{label}</Animated.Text>
                    <TouchableWithoutFeedback onPress={toggleIcon}><View>
                        <Icon name={icon ? icon : ''} width={20} height={20} fill={AppStyles.inputField_color_1}
                              style={styles().icon}/></View>
                    </TouchableWithoutFeedback>
                    <TextInput
                        onChangeText={text => HandleText(name, text)} ref={inputRef}
                        style={[styles().InputField, styles().borderColor]} onFocus={() => handleFocus(true)}
                        onBlur={() => handleFocus(false)} secureTextEntry={type === 'password' ? iconToggle : false}
                        defaultValue={initialValue} editable={editable} keyboardType={keyboardType}
                        maxLength={maxLength} returnKeyType={returnKeyType}></TextInput>
                </View>
            }
        </View>
    )

}


InputField.defaultProps = {
    label: '',
    name: '',
    type: 'text',
    editable: true,
    keyboardType: 'default',
    initialValue: "",
    validation: false,
}

const styles = (isValid) => StyleSheet.create({
    borderColor: {
        borderBottomColor: isValid ? AppStyles.inputField_success : isValid == false ? AppStyles.inputField_warning : AppStyles.inputField_color_1
    },
    InputField: {
        borderBottomWidth: 1,
        fontSize: 14,
    },
    label: {
        fontSize: 14,
        textAlign: 'left',
        color: AppStyles.inputField_color_1,
    },
    icon: {
        position: 'absolute',
        right: 10,
        top: 18,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    iconMargin: {
        marginLeft: 20
    },
    errorMessage: {
        textAlign: 'left',
        color: AppStyles.inputField_warning
    },
    container: {
        marginTop: 18,
        padding: 1,
        width: '100%',
    }
})

export default InputField

