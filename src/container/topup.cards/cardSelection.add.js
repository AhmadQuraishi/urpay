// @flow
import * as React from 'react';
import {
    DeviceEventEmitter,
    KeyboardAvoidingView,
    Platform,
    View,
} from 'react-native';
import style from './cardSelection.add.style';
import Card from '../../components/Card';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Field, replace} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import Text from '../../components/Text';
import Switcher from '../../components/inputFields/Switcher';
import {Util} from '../../util';
import {Cards_CreditCard} from '../../components/Cards.CreditCard';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import type {CreditCardDetailsType} from '../../util/types';
import API from '../../api';
import type {Topup_CardsContextType} from './index.type';
import type {TopupOptionsContextType} from '../topup.options/index.type';
import {TopupOptionsContext} from '../topup.options';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Topup_CardsContext} from './index';
import {Button_Icon} from '../../components/Button.Icon';
import {AppStyles} from '../../App.style';

type Props = {};
export const _AddNewCard = (props: Props): * => {
    const topupCards_ContextState: Topup_CardsContextType = React.useContext(
        Topup_CardsContext,
    );
    const topupOptionsContextState: TopupOptionsContextType = React.useContext(
        TopupOptionsContext,
    );
    const reduxState: ReducerTypes = useSelector((state) => state);
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const [saveCard, setSaveCard] = React.useState(false);
    const refsList = {
        cardName: React.useRef(),
        expiry: React.useRef(),
        cvv: React.useRef(),
        cardAlies: React.useRef(),
    };
    React.useEffect(() => {
        const eventListener = DeviceEventEmitter.addListener('eventKey', onCancel);
        return () => {
            eventListener.remove();
        };
    }, []);
    const onCancel = () => {
        console.log('CANCEL');
        topupCards_ContextState.cardManage.setCardPage(null);
    };
    /**
     * format expiry date
     * @type {function(*): (*|string)}
     */

    const expiryDateFormatter = React.useCallback((value, prevValue) => {
        //validate date format
        const checkNumber = new RegExp('^[0-9]*/*[0-9]{0,2}$', 'g');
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

    const createSavedCard = async (values) => {
        return new Promise(async (resolve, reject) => {
            try {

                const cardNumber = await Util.Functions.RSAEncryption(values.cardNumber);
                const date = values.expiry.split('/');

                const response = await API.API_Calls.Payments.createSavedCard({
                    type: 'Credit',
                    isPrimary: values.isPrimary,
                    cardAlias: values.cardAlias,
                    cardNumber: cardNumber,
                    expiryMonth: date[0],
                    expiryYear: '20' + date[1],
                });
                if (response.withError === true) {
                    dispatch(
                        SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
                    );
                    return resolve(false)
                }
                dispatch(SetToast('card has been saved seccssfully', 'success', false));
                return resolve(true)
            } catch (e) {
                dispatch(
                    SetToast(API.getErrorMessage(e.errorCode), 'danger', false)
                );
                return resolve(false)
            }
        })
    };
    const onSubmit = async (values, actions) => {
        console.log('here are the values', values);
        props.cardInfo.current = {
            cardNum: values.cardNumber,
            cardHolderName: values.cardHolderName,
            cvv2: values.cvv,
            expiryDate: values.expiry,
            isPrimary: values.isPrimary,
            cardAlias: values.cardAlias,
        };

        return new Promise(async (resolve, reject) => {
            if (saveCard) {
                const status = await createSavedCard(values, reject);
                if (status === false) {
                    actions.setSubmitting(false)
                    return
                }
            }
            await props.validateTxn(values);
            actions.setSubmitting(false)
            topupCards_ContextState.cardManage.setCardPage('addNewCardConfirm');
        })

    };

    return (
        <Form
            initialValues={{
                cardHolderName: '',
                cardNumber: '',
                expiry: '',
                cvv: '',
                cardAlias: '',
                isPrimary: false,
                saveCard: saveCard,
            }}
            onSubmit={onSubmit}
            validateSchema={Util.FormValidations.addCard}>
            {({handleSubmit, isSubmitting, values, setFieldValue}) => {
                return (
                    <KeyboardAvoidingView
                        enabled
                        behavior={Platform.OS === 'ios' ? 'padding' : null}
                        style={{flexGrow: 1, width: '100%'}}>
                        <FormBody
                            handleKeyboard={false}
                            backgroundColor={'transparent'}
                            containerStyle={{padding: 0}}>
                            <Card style={{margin: 0}}>
                                <Button_Icon
                                    icon={'Cancel'}
                                    color={AppStyles.primary_color_3}
                                    size={15}
                                    style={style.closeButton}
                                    onPress={onCancel}
                                />
                                <View>
                                    <Field
                                        name={'cardHolderName'}
                                        component={InputField}
                                        blurOnSubmit={false}
                                        label={'Cardholder Name'}
                                        nextAutoSelectedRef={refsList.cardName}
                                        placeholder={'Please Enter'}
                                        style={style.field}
                                    />
                                    <Field
                                        forwardRef={refsList.cardName}
                                        name={'cardNumber'}
                                        component={InputField}
                                        label={'Cardholder Number'}
                                        blurOnSubmit={false}
                                        nextAutoSelectedRef={refsList.expiry}
                                        placeholder={'XXXX XXXX XXXX XXXX'}
                                        style={style.field}
                                        keyboardType={'number-pad'}
                                        maxLength={16}
                                    />
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                        }}>
                                        <Field
                                            forwardRef={refsList.expiry}
                                            name={'expiry'}
                                            component={InputField}
                                            label={'Expiry Date'}
                                            blurOnSubmit={false}
                                            nextAutoSelectedRef={refsList.cvv}
                                            fieldFormatter={expiryDateFormatter}
                                            maxLength={5}
                                            placeholder={'MM / YY'}
                                            keyboardType={'numeric'}
                                            style={{marginBottom: 10, flex: 1.5, marginRight: 5}}
                                        />
                                        <Field
                                            forwardRef={refsList.cvv}
                                            name={'cvv'}
                                            component={InputField}
                                            label={'CVV'}
                                            keyboardType={'numeric'}
                                            maxLength={3}
                                            placeholder={'XXX'}
                                            style={{marginBottom: 10, flex: 1}}
                                        />
                                    </View>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                        }}>
                                        <Text size={6} weight={'light'} style={[style.label]}>
                                            save this card
                                        </Text>
                                        <Switcher
                                            value={saveCard}
                                            upperFunction={(value) => {
                                                Util.Functions.LayoutAnimation('easeInEaseOut');
                                                setSaveCard(value);
                                            }}
                                        />
                                    </View>
                                    {saveCard && (
                                        <Field
                                            forwardRef={refsList.cardAlias}
                                            name={'cardAlias'}
                                            component={InputField}
                                            label={'Nik Name'}
                                            disabled={!saveCard}
                                            blurOnSubmit={false}
                                            placeholder={'NikName'}
                                            style={style.field}
                                            maxLength={30}
                                        />
                                    )}
                                    {saveCard && (
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                justifyContent: 'space-between',
                                            }}>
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
                                        </View>
                                    )}
                                </View>
                            </Card>
                            <Button
                                label={'Submit'}
                                action={handleSubmit}
                                disabled={isSubmitting}
                                loading={isSubmitting}
                                type={'primary'}
                                style={{marginTop: 30, marginBottom: 30}}
                            />
                        </FormBody>
                    </KeyboardAvoidingView>
                )
            }}
        </Form>
    );
};
