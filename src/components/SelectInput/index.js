// @flow
import * as React from 'react';
import {Modal, Platform, ScrollView, TouchableHighlight, TouchableOpacity, View} from 'react-native';
import {Picker} from '@react-native-community/picker';
import _ from 'lodash';
import style from './style';
import {Text} from '../Text';
import {_InputField} from './inputField';


type Props = {
    name: string,
    label: string,
    options: Array<{ label: string, value: string }>,
    style: any,
    editable: boolean,
    selectedValue: string,
    onValueChange: (value: string)=>void,
    validationText?:string,
    onCancel: ()=>void,
};
export const SelectInput = (props: Props) => {
    const [showPicker, setShowPicker] = React.useState(false);


    const close = React.useCallback(() => {
        setShowPicker(false);
        if (props.onCancel) {
            props.onCancel();
        }
    }, []);

    const openPicker = () => {
        if (isFieldEditable() === false) {
            return;
        }
        if (Platform.OS === 'ios') {
            //set first option once we open the picker.
            props.form.setFieldValue(props.field.name, props.options[0].value);
            props.form.setFieldTouched(props.field.name, true);
        }
        setShowPicker(true);
    };

    const onSelect = (value) => {
        if (props.form) {
            const found = _.find(props.options, {value: value});
            if (found) {
                props.form.setFieldValue(props.field.name, value);
                props.form.setFieldTouched(props.field.name, true);
            }
        } else {
            props.onValueChange(value);
        }

        if (Platform.OS !== 'ios') {
            setShowPicker(false);
        }
    };

    /**
     * Get selected label
     * @param value
     * @returns {*}
     */
    const getOptionLabel = (value: string) => {
        const found = _.find(props.options, {value: value});
        if (found) {
            return found.label;
        }
    };

    /**
     * get input field value
     * @returns {*}
     */
    const getInputValue = () => {
        if (props.form) {
            return getOptionLabel(props.form.values[props.field.name]);
        } else {
            return getOptionLabel(props.selectedValue);
        }
    };

    const isAndroidOptionSelected = (value) => {
        if (Platform.OS !== 'ios') {
            if (props.form) {
                return props.form.values[props.field.name] === value;
            } else {
                return props.selectedValue === value;
            }
        }
    };

    const isFieldEditable = () => {
        if (props.form) {
            return props.form.isSubmitting === false;
        } else {
            return props.editable;
        }
    };

    const validationMessage = ()=>{
        if(props.form && props.form.errors && props.form.errors[props.field.name]){
            return(
                <Text fontFamily={'regular'} style={style.validationMessage}>
                    {props.form.errors[props.field.name]}
                </Text>
            )
        }else if(props.validationText){
            return(
                <Text fontFamily={'regular'} style={style.validationMessage}>
                    {props.validationText}
                </Text>
            )
        }else{
            return null;
        }
    }

    if (Platform.OS === 'ios') {
        return (
            <View style={[{opacity: isFieldEditable() ? 1 : 0.5}, props.style]}>
                <_InputField
                    value={getInputValue()}
                    label={props.label}
                    onPress={openPicker}/>
                {
                    validationMessage()
                }
                <Modal visible={showPicker} transparent={true} animationType={'fade'}>
                    <View style={style.iosPickerModal}/>
                    <View style={style.iosPicker}>
                        <TouchableOpacity onPress={close} style={style.cancelContainer}>
                            <Text style={style.cancelLabel}>Done</Text>
                        </TouchableOpacity>
                        <Picker selectedValue={props.form ? props.form.values[props.field.name] : props.selectedValue}
                                onValueChange={onSelect}>
                            {
                                props.options.map((option, index) => {
                                    return (
                                        <Picker.Item key={option.value} label={option.label} value={option.value}/>
                                    );
                                })
                            }
                        </Picker>
                    </View>
                </Modal>
            </View>
        );
    } else {
        return (
            <View style={[props.style]}>
                <_InputField value={getInputValue()}
                             label={props.label}
                             onPress={openPicker}/>
                {
                    validationMessage()
                }
                <Modal visible={showPicker} transparent={true} animationType={'fade'}>
                    <TouchableOpacity activeOpacity={1} style={style.iosPickerModal} onPress={() => {
                        setShowPicker(false);
                    }}/>
                    <View style={style.androidCardContainer}>
                        <View style={style.androidPicker}>
                            <ScrollView contentContainerStyle={style.androidScroll}>

                                {
                                    props.options.map((option, index) => {
                                        return (
                                            <TouchableHighlight key={option.value} activeOpacity={0.5}
                                                                underlayColor={'#DDD'}
                                                                style={{backgroundColor: isAndroidOptionSelected(option.value) ? '#ddd' : null}}
                                                                onPress={onSelect.bind(this, option.value)}>
                                                <View style={style.androidPickerText}>
                                                    <Text>{option.label}</Text>
                                                </View>
                                            </TouchableHighlight>
                                        );
                                    })
                                }
                            </ScrollView>
                        </View>
                    </View>
                </Modal>
            </View>
        );
    }
};
