// @flow
import * as React from 'react';
import {KeyboardAvoidingView, Platform, View} from 'react-native';
import style from './cardSelection.add.style';
import Card from '../../components/Card';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import Text from '../../components/Text';
import Switcher from '../../components/inputFields/Switcher';
import {Util} from '../../util';
import {Cards_CreditCard} from '../../components/Cards.CreditCard';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';

type Props = {};
export const _AddNewCard = (props: Props) => {


    const dispatch = useDispatch();
    const {t} = useTranslation();
    const [saveCard, setSaveCard] = React.useState(false);
    const refsList = {cardName: React.useRef(), expiry: React.useRef(), cvv: React.useRef(), cardAlies: React.useRef()};

    /**
     * format expiry date
     * @type {function(*): (*|string)}
     */
    const expiryDateFormatter = React.useCallback((value, prevValue) => {
        //validate date format
        const checkNumber = new RegExp('^[0-9]*\/*[0-9]{0,2}$', 'g');
        const isValidNumber = checkNumber.test(value.trim());
        if (isValidNumber === false) {
            return false;
        }
        const isRemoving = prevValue.length > value.length;

        if (value.length === 2 && !isRemoving) {
            return `${value}/`;
        } else if (value.length === 2 && isRemoving) {
            return `${value.substring(0, 1)}`;
        }
        return value;
    }, []);

    const onSubmit = (values) => {
        const cardType = Util.Functions.GetCreditCardType(values.cardNumber);
        if (cardType === false) {
            dispatch(SetToast(t('topUp.messages.5'), 'warning', false));
            return Promise.resolve();
        } else {
            console.log('here ');
            props.onSubmit({...values, saveCard: saveCard});
            return Promise.resolve();
        }
    };

    return (
        <Form initialValues={{
            cardHolderName: '',
            cardNumber: '',
            expiry: '',
            cvv: '',
            cardAlias: '',
            isPrimary: false,
            saveCard: saveCard,
        }} onSubmit={onSubmit} validateSchema={Util.FormValidations.addCard}>
            {
                ({handleSubmit, isSubmitting, values, setFieldValue}) => {
                    return (
                        <KeyboardAvoidingView enabled behavior={Platform.OS === 'ios' ? 'padding' : null}
                                              style={{flexGrow: 1}} keyboardVerticalOffset={150}>
                            <FormBody handleKeyboard={false} backgroundColor={'transparent'}>
                                <View>
                                    <Field name={'cardHolderName'}
                                           component={InputField}
                                           blurOnSubmit={false}
                                           label={'Cardholder Name'}
                                           nextAutoSelectedRef={refsList.cardName}
                                           placeholder={'Please Enter'}
                                           style={style.field}/>
                                    <Field forwardRef={refsList.cardName}
                                           name={'cardNumber'}
                                           component={InputField}
                                           label={'Cardholder Number'}
                                           blurOnSubmit={false}
                                           nextAutoSelectedRef={refsList.expiry}
                                           placeholder={'XXXX XXXX XXXX XXXX'}
                                           style={style.field}
                                           keyboardType={'number-pad'} maxLength={16}/>
                                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                        <Field forwardRef={refsList.expiry}
                                               name={'expiry'}
                                               component={InputField}
                                               label={'Expiry Date'}
                                               blurOnSubmit={false}
                                               nextAutoSelectedRef={refsList.cvv}
                                               fieldFormatter={expiryDateFormatter}
                                               maxLength={5}
                                               placeholder={'MM / YY'}
                                               keyboardType={'numeric'}
                                               style={{marginBottom: 10, flex: 1.5, marginRight: 5}}/>
                                        <Field forwardRef={refsList.cvv}
                                               name={'cvv'}
                                               component={InputField}
                                               label={'CVV'}
                                               keyboardType={'numeric'}
                                               maxLength={4}
                                               placeholder={'XXX'}
                                               style={{marginBottom: 10, flex: 1}}/>
                                    </View>
                                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                        <Text size={6} weight={'light'} style={[style.label]}>save this card</Text>
                                        <Switcher
                                            value={saveCard}
                                            upperFunction={(value) => {
                                                setSaveCard(value);
                                            }}
                                        />
                                    </View>
                                    {saveCard && <Field forwardRef={refsList.cardAlias}
                                                        name={'cardAlias'}
                                                        component={InputField}
                                                        label={'Nik Name'}
                                                        disabled={!saveCard}
                                                        blurOnSubmit={false}
                                                        placeholder={'NikName'}
                                                        style={style.field}
                                                        maxLength={16}/>}
                                    {
                                        saveCard &&
                                        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                            <Text size={6} weight={'light'} style={[style.label]}>
                                                set it as Primary cards
                                            </Text>
                                            <Switcher
                                                disabled={!saveCard}
                                                value={values.isPrimary}
                                                upperFunction={(value) => {
                                                    console.log('here is the value ', value);
                                                    setFieldValue('isPrimary', value);
                                                }}
                                            />
                                        </View>}
                                    <Button label={'Submit'} action={handleSubmit} type={'primary'}
                                            style={{marginTop: 30, marginBottom: 30}}/>
                                    <View style={{flex: 1}}/>
                                </View>


                            </FormBody>
                        </KeyboardAvoidingView>
                    );
                }
            }
        </Form>
    );
};
