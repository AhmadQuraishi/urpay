// @flow
import * as React from 'react';
import {TouchableWithoutFeedback, View} from 'react-native';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import {FieldLabelStyle, SharedStyles, StyleFieldBasedOnProps} from '../_sharedStyle';
import Text from '../../Text';
import Icon from '../../Icons';
import {AppStyles} from '../../../App.style';

type Props = {
    label: string,
    name: string,
    form?: any,
    field?: any,
    value?: string,
    styleType: any,
    validationMessage: string,
    mode: 'date' | 'time' | 'datetime',
    onChange: (date: Date)=>void,
    disabled: boolean,
};
export const DatePicker = (props: Props) => {
    const [date, setDate] = React.useState(new Date(1598051730000));
    const [mode, setMode] = React.useState('date');
    const [show, setShow] = React.useState(false);


    /**
     * Style input field
     * @returns {[*]}
     */
    const InputStyle = () => {
        const isInvalid: any = props.form && props.form.errors && props.form.errors[props.field.name] && props.form.touched[props.field.name] === true;
        return StyleFieldBasedOnProps(false, props.styleType, isInvalid, false, props.disabled === true);
    };

    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(false);
        console.log(event);
        setDate(currentDate);
        if (props.form) {
            props.form.setFieldValue(props.field.name, selectedDate);
            props.form.setFieldTouched(props.field.name, true);
        } else {
            props.onChange(selectedDate);
        }
    };

    const showMode = (currentMode) => {
        setShow(true);
        setMode(currentMode);
        if (props.form) {
            props.form.setFieldTouched(props.field.name, true);
        }
    };

    const showDatepicker = () => {
        if (props.mode === 'date') {
            showMode('date');
        } else {
            showMode('time');
        }
    };

    const getLabelStyleFromType = () => {
        return FieldLabelStyle(props.styleType);
    };

    return (
        <>
            <View style={[props.style]}>
                <TouchableWithoutFeedback onPress={showDatepicker}>
                    <View>
                        {
                            props.label &&
                            <Text size={5} weight={'regular'} style={[SharedStyles.label, getLabelStyleFromType()]}>
                                {props.label}
                            </Text>
                        }
                        <View style={[...InputStyle(), {
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }, props.inputFieldStyle]}>
                            <Text style={[SharedStyles.selectInputField, props.inputFieldFontStyle]}>
                                {
                                    props.field ? moment(props.field.value).format(`DD/MM/YYYY`) : props.value
                                }
                            </Text>
                        </View>
                        {

                            <View style={{position: 'absolute', width: '100%', height: '100%', opacity: 0}}>
                                <DateTimePicker
                                    value={date}
                                    mode={mode}
                                    is24Hour={true}
                                    display="default"
                                    onChange={onChange}
                                    style={{flex: 1}}
                                />
                            </View>
                        }
                    </View>
                </TouchableWithoutFeedback>
                {
                    props.form && props.form.errors && props.form.errors[props.field.name] && props.form.touched[props.field.name] === true ?
                        <Text weight={'light'} style={[SharedStyles.errorMessage]}>
                            {props.form.errors[props.field.name]}
                        </Text>
                        : props.validationMessage ?
                        <Text weight={'light'} style={[SharedStyles.errorMessage]}>
                            {props.validationMessage}
                        </Text>
                        : null
                }
            </View>
        </>
    );
};
