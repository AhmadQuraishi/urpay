// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Text from '../Text';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import {Form} from '../Form';
import FormBody from '../FormBody';
import {Cards_CreditCard} from '../Cards.CreditCard';
import {Field} from 'formik';
import InputField from '../inputFields/TextInputField';
import Switcher from '../Switcher';
import Button from '../Button';
import {Util} from '../../util';
import type {CreditCardDetailsType} from '../../util/types';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useTranslation} from 'react-i18next';


type Props = {
    close: ()=>void,
    onSubmit: (values: CreditCardDetailsType)=>void,
};
export const Pages_AddCreditCard = (props: Props) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const [cardDetails, setCardDetails] = React.useState({num: '', name: ''});
    expiryDateValue = '';

    /**
     * format expiry date
     * @type {function(*): (*|string)}
     */
    const expiryDateFormatter = React.useCallback((value) => {
        //validate date format
        const checkNumber = new RegExp('^[0-9]*\/*[0-9]{0,2}$', 'g');
        const isValidNumber = checkNumber.test(value.trim());
        if (isValidNumber === false) {
            return this.expiryDateValue;
        }
        const isRemoving = this.expiryDateValue.length > value.length;

        if (value.length === 2 && !isRemoving) {
            this.expiryDateValue = `${value}/`;
            return `${value}/`;
        } else if (value.length === 2 && isRemoving) {
            this.expiryDateValue = `${value.substring(0, 1)}`;
            return `${value.substring(0, 1)}`;
        }
        this.expiryDateValue = value;
        return value;
    }, []);

    const onSubmit = (values) => {
        const cardType = Util.Functions.GetCreditCardType(values.cardNumber);
        if (cardType === false) {
            dispatch(SetToast(t('topUp.messages.5'),'warning',false));
            return Promise.resolve();
        } else {
            props.onSubmit(values);
            return Promise.resolve();
        }
    };

    return (
        <View style={{flex: 1, borderTopRightRadius: 10, borderTopLeftRadius: 10, paddingBottom: 30}}>
            <View style={{
                width: '100%',
                height: 50,
                paddingLeft: AppStyles.page_padding,
                paddingRight: AppStyles.page_padding,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#fff',
            }}>
                <Text size={3}>Add New Card</Text>
                <TouchableOpacity onPress={props.close}>
                    <Icon name={'Cancel'} height={12} width={12} fill={AppStyles.base_color_1}/>
                </TouchableOpacity>
            </View>

            <Form initialValues={{
                cardHolderName: '',
                cardNumber: '',
                expiry: '',
                cvv: '',
                saveCard: 'false',
                nickname: '',
                isFav: 'false',
            }} onSubmit={onSubmit} validateSchema={Util.FormValidations.addCard}>
                {
                    ({handleSubmit, isSubmitting, values}) => {
                        return (
                            <FormBody handleKeyboard={true}>
                                <Cards_CreditCard cardNum={values.cardNumber || 'XXXXXXXXXXXXXXXX'}
                                                  userName={values.cardHolderName || 'ABCD'}/>
                                <View style={{marginTop: 15, paddingBottom: 100}}>
                                    <Field name={'cardHolderName'} component={InputField} label={'Cardholder Name'}
                                           placeholder={'Please Enter'} style={{marginBottom: 10}}/>
                                    <Field name={'cardNumber'} component={InputField} label={'Cardholder Number'}
                                           placeholder={'XXXX XXXX XXXX XXXX'} style={{marginBottom: 10}}
                                           keyboardType={'numeric'}/>
                                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                        <Field name={'expiry'} component={InputField} label={'Expiry Date'}
                                               fieldFormatter={expiryDateFormatter}
                                               placeholder={'MM / YY'} keyboardType={'numeric'}
                                               style={{marginBottom: 10, flex: 1.5, marginRight: 5}}/>
                                        <Field name={'cvv'} component={InputField} label={'CVV'}
                                               keyboardType={'numeric'}
                                               placeholder={'XXX'} style={{marginBottom: 10, flex: 1}}/>
                                    </View>
                                    <View style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 10,
                                        paddingRight: 10,
                                    }}>
                                        <Text type={'label'}>Save this card for future</Text>
                                        <Field name={'saveCard'} component={Switcher}/>
                                    </View>
                                    <Field name={'nickname'} component={InputField} label={'Nickname'}
                                           placeholder={'Nickname'} style={{marginBottom: 10, flex: 1}}/>
                                    <View style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: 10,
                                        paddingRight: 10,
                                    }}>
                                        <Text type={'label'}>Make it favorite</Text>
                                        <Field name={'isFav'} component={Switcher}/>
                                    </View>
                                    <Button label={'Submit'} action={handleSubmit} type={'primary'}
                                            style={{marginTop: 30, marginBottom: 30}}/>

                                </View>
                            </FormBody>
                        );
                    }
                }
            </Form>

        </View>
    );
};
