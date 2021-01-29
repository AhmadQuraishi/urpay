// @flow
import * as React from 'react';
import {View, ScrollView, TouchableOpacity} from 'react-native';
import {Cards_CreditCard} from "../../components/Cards.CreditCard";
import PageContainer from "../../components/PageContainer";
import {AppStyles} from "../../App.style";
import Text from "../../components/Text";
import Icon from "../../components/Icons";
import {Form} from "../../components/Form";
import FormBody from "../../components/FormBody";
import {Field} from "formik";
import InputField from "../../components/inputFields/TextInputField";
import Switcher from "../../components/inputFields/Switcher";


type Props = {};
export const Topup_CardManagementAddCard = (props: Props) => {


    const onSubmit = () => {

    }

    return (
        <View style={{flex: 1, overflow: 'hidden', borderTopRightRadius: 10, borderTopLeftRadius: 10}}>
            <View style={{
                width: '100%',
                height: 50,
                paddingLeft: 10,
                paddingRight: 10,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#fff'
            }}>
                <Text type={'h2-r'}>Add New Card</Text>
                <TouchableOpacity onPress={props.close}>
                    <Icon name={'Cancel'} height={12} width={12} fill={AppStyles.icon_color_1}/>
                </TouchableOpacity>
            </View>
            {/*<Cards_CreditCard type={'VISA'}/>*/}
            {/*<Cards_CreditCard type={'VISA'}/>*/}
            {/*<Cards_CreditCard type={'VISA'}/>*/}
            {/*<Cards_CreditCard type={'VISA'}/>*/}

            <Form initialValues={{}} onSubmit={onSubmit}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody handleKeyboard={false}>
                            <Cards_CreditCard type={'VISA'}/>
                            <View style={{marginTop: 15, paddingBottom: 30}}>
                                <Field name={'cardHolderName'} component={InputField} label={'Cardholder Name'}
                                       placeholder={'Please Enter'} style={{marginBottom: 10}}/>
                                <Field name={'cardNumber'} component={InputField} label={'Cardholder Number'}
                                       placeholder={'XXXX XXXX XXXX XXXX'} style={{marginBottom: 10}}
                                       keyboardType={'numeric'}/>
                                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                    <Field name={'expiry'} component={InputField} label={'Expiry Date'}
                                           placeholder={'DD-MM-YYYY'} keyboardType={'numeric'}
                                           style={{marginBottom: 10, flex: 1.5, marginRight: 5}}/>
                                    <Field name={'cvv'} component={InputField} label={'CVV'} keyboardType={'numeric'}
                                           placeholder={'XXX'} style={{marginBottom: 10, flex: 1}}/>
                                </View>
                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: 10,
                                    paddingRight: 10
                                }}>
                                    <Text type={'label'}>Save this card for future</Text>
                                    <Switcher/>
                                </View>
                                <Field name={'nickname'} component={InputField} label={'Nickname'}
                                       placeholder={'Nickname'} style={{marginBottom: 10, flex: 1}}/>
                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: 10,
                                    paddingRight: 10
                                }}>
                                    <Text type={'label'}>Make it favorite</Text>
                                    <Switcher/>
                                </View>

                            </View>
                        </FormBody>
                    )
                }
            </Form>

        </View>
    );
};
