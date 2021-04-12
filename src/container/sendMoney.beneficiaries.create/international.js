// @flow
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import API from '../../api';
import PageContainer from '../../components/PageContainer';
import type {Beneficiaries_SendMoney_Context_Type} from './index';
import {Beneficiaries_SendMoney_Context} from './index';
import {Loader} from '../../components/Loader';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import style from './style';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {Field} from 'formik';
import {useTranslation} from 'react-i18next';
import {InternationalTransfer_DynamicFields} from './international.dynamicFields';
import Button from '../../components/Button';
import InputField from '../../components/inputFields/TextInputField';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';


export type InternationalStaticFields = {
    _countryCode: string,
    _currency: string,
    _deliveryOption: string,
    _iban?: string, //this is in case of bank deposit
    _nickname: string,
    _firstName: string,
    _lastName: string,
    _mobile: string,
    _phoneCountryCode: string,
    _relationship: string,
    _other: string
}

type Props = {};
export const InternationalTransfer = (props: Props): * => {
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const navigation = useNavigation();
    const {t} = useTranslation();
    const deliveriesList = React.useRef([]);
    const Beneficiaries_SendMoney_States: Beneficiaries_SendMoney_Context_Type = React.useContext(Beneficiaries_SendMoney_Context);
    const [loading, setLoading] = React.useState(false);
    const [countriesList, setCountriesList] = React.useState(null);
    const [deliveryOption, setDeliveryOptions] = React.useState(null);
    const [countryCurrencies, setCountryCurrencies] = React.useState(null);
    const [agentId, setAgentId] = React.useState(null);
    const currentSelectedCountry = React.useRef(null);
    const currentSelectedDelivery = React.useRef(null);
    const currentSelectedId = React.useRef(null);
    const [formInitialState, setFormInitialState] = React.useState({});


    React.useEffect(() => {
        getCountriesList();
    }, []);


    const getCountriesList = async () => {
        try {
            setLoading(true);
            const response = await API.API_Calls.MoneyGram.getMoneyGramLookup({returnCountriesList: true});
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setLoading(false);
                return;
            }

            //setup dropdown options
            const countriesList = response.body.countriesList.map(country => ({
                label: country.countryName,
                value: country.countryCode,
            }));
            setCountriesList(countriesList);
            setDeliveryOptions(null);
            setCountryCurrencies(null);
            setLoading(false);
        } catch (e) {
            console.log(e);
            setLoading(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    const getDataRelatedToCountry = async (countryCode: string, deliveryID: string, currency: string) => {
        try {
            setLoading(true);
            const [currenciesResponse, deliveryOptionsResponse] = await Promise.all([
                API.API_Calls.MoneyGram.getMoneyGramLookup({
                    countryCode: countryCode,
                    returnCountriesList: false,
                    returnCountryCurrenciesList: true,
                    returnDeliveryOptionsList: false,
                    returnCurrenciesList: false,
                }),
                API.API_Calls.MoneyGram.getMoneyGramLookup({
                    countryCode: countryCode,
                    returnCountriesList: false,
                    returnCountryCurrenciesList: false,
                    returnDeliveryOptionsList: true,
                }),
            ]);
            if (currenciesResponse.withError === true || deliveryOptionsResponse.withError === true) {
                dispatch(SetToast(API.getErrorMessage(currenciesResponse.errorCode || deliveryOptionsResponse.errorCode), 'danger'));
                setLoading(false);
                return;
            }


            const deliveriesGroup = _.groupBy(currenciesResponse.body.countryCurrenciesList, x => (x.deliveryOption));
            const deliveriesList = [];
            for (const deliveryKey in deliveriesGroup) {
                const found = _.find(deliveryOptionsResponse.body.deliveryOptionsList, {deliveryOption: deliveryKey});
                if (found) {
                    deliveriesList.push({label: found.deliveryOptionName, value: found.deliveryOption});
                }
            }
            if (deliveryID === undefined) {
                setDeliveryOptions(deliveriesList);
                setCountryCurrencies(null);
            } else if (currency === undefined) {
                const selectedDelivery = deliveriesGroup[deliveryID];
                console.log('-----||', selectedDelivery);
                const currenciesList = selectedDelivery.map(x => {
                    if (x.receiveAgentId) {
                        return ({
                            label: `${x.receiveCurrency.toUpperCase()} - ${x.receiveAgentAbbreviation}`,
                            value: `${x.receiveCurrency}-${x.receiveAgentId}`,
                        });
                    } else {
                        return ({
                            label: x.receiveCurrency.toUpperCase(),
                            value: x.receiveCurrency,
                        });
                    }
                });

                setCountryCurrencies(currenciesList);
            }

            setTimeout(() => {
                setLoading(false);
            }, 500);
        } catch (e) {
            setTimeout(() => {
                setLoading(false);
            }, 1000);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    const validateFields = (value) => {
        let error;
        if (!value) {
            error = 'Please enter';
        }
        return error;
    };

    /**
     * used to extract dynamic fields from form values.
     * we can know the dynamic fields by check if the key dont start with underscore "_"
     * @param values
     * @returns {[]}
     */
    const getDynamicFields = (values) => {
        const list = [];
        for (const x in values) {
            if (x[0] !== '_') {
                list.push({[x]: values[x]});
            }
        }
        return list;
    };

    const onSubmit = (values: InternationalStaticFields) => {
        return new Promise(async (resolve, reject) => {
            //extract dynamic fields from values
            const dynamicFields = getDynamicFields(values);
            const selectedCurrency = values._currency.split('-');
            try {
                resolve();
                navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM, {
                    type: 'moneygram',
                    pageTitle: t('moneyGram.confirm'),
                    profileShowingName: values._nickname,
                    profileShowingLetters: `${values._firstName} ${values._lastName}`,
                    details: [
                        {label: t('beneficiaries.nickname'), value: values._nickname},
                        {label: t('beneficiaries.countryCode'), value: values._countryCode},
                        {label: t('beneficiaries.fullName'), value: `${values._firstName} ${values._lastName}`},
                        {label: t('beneficiaries.mobile'), value: values._mobile},
                        {
                            label: t('beneficiaries.internationalCreation.deliveryOption'),
                            value: _.find(deliveryOption, {value: values._deliveryOption}).label,
                        },
                        {
                            label: t('beneficiaries.internationalCreation.currency'),
                            value: _.find(countryCurrencies, {value: values._currency}).label,
                        },
                        {
                            label: t('beneficiaries.relationsShip'),
                            value: values._relationship === '005' ? values._other : _.find(Util.Constants.RELATION_SHIP_LIST, {value: values._relationship}).label,
                        },
                        ,
                        ...values?.accountNumber ?
                            [
                                {
                                    label: 'Account Number',
                                    value: values.accountNumber,
                                },
                            ] : [],
                        ...dynamicFields ? dynamicFields.map(key => {
                            const objKey = Object.keys(key)[0];
                            return ({
                                label: objKey,
                                value: objKey === 'BANKNAME' ? key[objKey].split('-')[1] : key[objKey],
                            });
                        }) : [],
                    ],
                    dataToSend: {
                        countryCode: values._countryCode,
                        currency: selectedCurrency[0],
                        firstName: values._firstName,
                        lastName: values._lastName,
                        mobile: values._mobile,
                        deliveryOption: values._deliveryOption,
                        nickName: values._nickname,
                        relationship: values._relationship,
                        otherRelationship: values._other,
                        receiverPhoneCountryCode: values._phoneCountryCode ? values._phoneCountryCode.split('-')[0] : undefined,
                        type: API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL,
                        agentId: selectedCurrency.length > 1 ? selectedCurrency[1] : undefined,
                        iban: values.accountNumber ? values.accountNumber : undefined,
                        bankIdentifier: values.BANKNAME ? values.BANKNAME.split('-')[0] : undefined,
                        branchName: values.BANKNAME ? values.BANKNAME.split('-')[1] : undefined,
                        dynamicFields: {
                            keyValuePair: dynamicFields,
                        },
                    },
                });
            } catch (e) {
                console.log(e);
                reject();
            }
        });
    };


    if (Beneficiaries_SendMoney_States.selectedTransferType === 0) {
        return null;
    }

    return (
        <>
            <Form enableReinitialize={false}
                  initialValues={{
                      _countryCode: '',
                      _currency: '',
                      _deliveryOption: '',
                  }} onSubmit={onSubmit}>
                {
                    ({handleSubmit, isSubmitting, values, setFieldValue}) => {
                        //check if country is changed to get related data
                        if (values._countryCode && (values._countryCode !== currentSelectedCountry.current)) {
                            currentSelectedCountry.current = values._countryCode;
                            getDataRelatedToCountry(values._countryCode);
                            setFieldValue('_currency', '');
                            setFieldValue('_deliveryOption', '');
                        }
                        if (values._deliveryOption && (values._deliveryOption !== currentSelectedDelivery.current)) {
                            currentSelectedDelivery.current = values._deliveryOption;
                            setFieldValue('_currency', '');
                            getDataRelatedToCountry(values._countryCode, values._deliveryOption);
                        }

                        return (
                            <FormBody handleKeyboard={true} backgroundColor={'transparent'}>
                                <Field name={'_countryCode'} validate={validateFields}
                                       label={t('beneficiaries.internationalCreation.country')}
                                       placeholder={t('beneficiaries.pleaseSelect')} type={'searchable'}
                                       style={style.fieldStyle} disabled={countriesList === null}
                                       component={SelectInput}
                                       options={countriesList}/>
                                <Field name={'_deliveryOption'}
                                       label={t('beneficiaries.internationalCreation.deliveryOption')}
                                       placeholder={t('beneficiaries.pleaseSelect')}
                                       style={style.fieldStyle} disabled={deliveryOption === null}
                                       component={SelectInput}
                                       options={deliveryOption || []}/>
                                <Field name={'_currency'}
                                       label={t('beneficiaries.internationalCreation.currency')}
                                       placeholder={t('beneficiaries.pleaseSelect')} type={'native'}
                                       style={style.fieldStyle} disabled={countryCurrencies === null}
                                       component={SelectInput}
                                       options={countryCurrencies || []}/>
                                {
                                    values._currency !== '' &&
                                    <InternationalTransfer_DynamicFields values={values} setFieldValue={setFieldValue}/>
                                }
                                <Button label={t('beneficiaries.next')} action={handleSubmit} style={{marginTop: 50}}/>
                            </FormBody>
                        );

                    }
                }

            </Form>
            <Loader visible={loading}/>
        </>
    );
};
