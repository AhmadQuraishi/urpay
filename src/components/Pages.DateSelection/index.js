// @flow
import * as React from 'react';
import {View, KeyboardAvoidingView} from 'react-native';
import style from './style';
import {AppHeader} from '../AppHeader';
import Text from '../Text';
import {SelectInput} from '../inputFields/SelectInput';
import {Util} from '../../util';
import Button from '../Button';
import {useTranslation} from 'react-i18next';
import {Form} from '../Form';
import FormBody from '../FormBody';
import InputField from '../inputFields/TextInputField';
import {Field} from 'formik';


type Props = {
    pageHeader: string,
    message: string,
    onClose: ()=>void,
    closeIcon: string,
    onSubmit: (date: string)=>void
};
export const Pages_DateSelection = (props: Props) => {
    const {t} = useTranslation();

    /**
     * format date
     * @type {function(*): (*|string)}
     */
    const expiryDateFormatter = (value, prevValue) => {
        const removedFormatValue = value.trim().replace(/\//g, '');
        // validate date format
        const checkNumber = new RegExp('^[0-9]*$', 'g');
        const isValidNumber = checkNumber.test(removedFormatValue);

        if (isValidNumber === false) {
            return false;
        }

        if (removedFormatValue.length > 4) {
            return `${removedFormatValue.substring(0, 2)}/${removedFormatValue.substring(2, 4)}/${removedFormatValue.substring(4)}`;
        } else if (removedFormatValue.length > 2) {
            return `${removedFormatValue.substring(0, 2)}/${removedFormatValue.substring(2)}`;
        } else {
            return `${removedFormatValue.substring(0)}`;
        }
    };


    const onSubmit = async (values, actions) => {
        await props.onSubmit(values);
        actions.setSubmitting(false);
    };

    return (
        <View style={{flex: 1}}>
            <AppHeader headerText={props.pageHeader}
                       leftIcon={{icon: props.closeIcon ? props.closeIcon : 'Back', action: props.onClose}}/>
            <View style={style.mainContainer}>
                <Form initialValues={{date: ''}} onSubmit={onSubmit} validateSchema={Util.FormValidations.yakeen}>
                    {
                        ({handleSubmit, isSubmitting, values}) => {
                            return (
                                <FormBody handleKeyboard={true} containerStyle={{flex: 1}}>
                                    <View style={style.formBodyContainer}>
                                        <Text size={5} weight={'regular'}
                                              style={style.message}>{props.message}</Text>
                                        <Field name={'date'} placeholder={'DD/MM/YYYY'} maxLength={10}
                                               fieldFormatter={expiryDateFormatter} type={'number'}
                                               keyboardType={'phone-pad'} style={{width: '100%'}}
                                               inputFieldStyle={{
                                                   height: 50,
                                                   fontSize: Util.Functions.FontSize(20),
                                                   textAlign: 'center',
                                               }}
                                               component={InputField}/>
                                    </View>
                                    <View style={{width: '100%', paddingBottom: 50}}>
                                        <Button label={'Continue'} action={handleSubmit} disabled={isSubmitting}
                                                loading={isSubmitting}/>
                                    </View>
                                </FormBody>

                            );
                        }
                    }
                </Form>
            </View>
        </View>
    );
};

Pages_DateSelection.defaultProps = {
    dateType: 'gregorian',
    includeDay: false,
};
