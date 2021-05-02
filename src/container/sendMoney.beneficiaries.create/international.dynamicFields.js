// @flow
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import {allCountries} from 'country-telephone-data';
import CountriesISO from 'country-iso-3-to-2';
import API from '../../api';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {AppStyles} from '../../App.style';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Field} from 'formik';
import style from './style';
import {SelectInput} from '../../components/inputFields/SelectInput';
import FormBody from '../../components/FormBody';
import Switcher from '../../components/inputFields/Switcher';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import {DatePicker} from '../../components/inputFields/DatePicker';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';


type Props = {
    values: Object,
    setFieldValue(name: string, value: string): void,
};
export const InternationalTransfer_DynamicFields = (props: Props) => {
    const {t} = useTranslation();
    const [dynamicFields, setDynamicFields] = React.useState(null);

    React.useEffect(() => {
        getDynamicFields();
    }, [props.values._currency]);

    React.useEffect(() => {
        if (props.values._countryCode) {
            const countries = _.sortBy(allCountries, x => (x.name));
            const phoneCountryCodesList = countries.map((v, index) => ({
                label: `+${v.dialCode} - ${v.name}`,
                countryCode: v.iso2,
                value: `${v.dialCode}-${index}`,
            }));
            const obj = _.find(phoneCountryCodesList, {countryCode: CountriesISO(props.values._countryCode).toLowerCase()});
            if (obj) {
                props.setFieldValue('_phoneCountryCode', obj.value);
            }
        }
    }, [dynamicFields]);

    const labels = (label) => {
        switch (label){
            case 'Bank Name':
                return t('beneficiaries.bankName')
            case 'Bank Account Number':
                return t('beneficiaries.bankAccNum')
            case 'Purpose of Transaction':
                return t('beneficiaries.PurposeOfTrans')
        }
    }

    const getDynamicFields = async () => {
        try {
            setDynamicFields(null);
            const selectedCurrency = props.values._currency.split('-');
            const response = await API.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields({
                deliveryOption: props.values._deliveryOption,
                receiveCountry: props.values._countryCode,
                receiveCurrency: selectedCurrency[0],
                receiveAgentID: selectedCurrency.length > 1 ? selectedCurrency[1] : undefined,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }
            const listToSet = response.body.map(field => {
                return ({
                    name: field.xmlTag,
                    visibility: field.visibility,
                    mandatory: field.visibility === API.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED,
                    label: field.fieldLabel,
                    order: field.displayOrder,
                    maxLength: field.fieldMax,
                    minLength: field.fieldMin,
                    fieldType: field.dataType,
                    isLov: field.enumerated === true,
                    validation: field.validationRegEx,
                    placeholder: field.exampleFormat,
                    lov: field.enumerated === true ? field.enumeratedValues.enumeratedValueInfo.map(val => ({
                        label:labels(val.label),
                        value:field.xmlTag === 'BANKNAME' ? `${val.value}-${val.label}` : val.value,
                    })) : null,

                });
            });
            const ls = _.filter(listToSet, {mandatory: true});
            setDynamicFields(ls);
        } catch (e) {
            console.log(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };


    const validateDynamicField = (field, value) => {
        let error;
        const reg = new RegExp(field.validation);
        if (reg.test(value) === false) {
            error = 'Please enter a valid value';
        }
        if (!value && field.mandatory === true) {
            error = t('beneficiaries.pleaseEnter');
        }
        if (value && (value.length > field.maxLength || value.length < field.minLength)) {
            error = 'Please enter a valid value';
        }
        return error;
    };

    const getPhoneCountryCode = () => {
        const countries = _.sortBy(allCountries, x => (x.name));
        return countries.map((v, index) => ({
            label: `+${v.dialCode} - ${v.name}`,
            value: `${v.dialCode}-${index}`,
        }));
    };


    const validateStaticFields = (validationType: 'mandatory' | 'email' | 'english', value) => {
        let error;
        switch (validationType) {
            case 'mandatory':
                if (!value) {
                    error = t('beneficiaries.pleaseEnter');
                }
                break;
            case 'english':
                if (!value) {
                    error = 'Please enter';
                } else {
                    const reg = new RegExp('^[a-zA-Z_ ]+$');
                    if (reg.test(value) === false) {
                        error = 'Please enter a valid value';
                    }
                }

        }
        console.log('REUR: ', error);
        return error;
    };


    if (dynamicFields === null) {
        return <ActivityIndicator color={AppStyles.primary_color_2}/>;
    }
    return (
        <View>
            <Field name={`_nickname`} label={t('beneficiaries.nickname')} keyboardType={'default'}
                   component={InputField} placeholder={t('beneficiaries.pleaseEnter')}
                   validate={validateStaticFields.bind(this, 'mandatory')}
                   maxLength={15} style={style.fieldStyle}/>
            <Field name={`_firstName`} label={t('beneficiaries.firstName')} keyboardType={'default'}
                   component={InputField} placeholder={t('beneficiaries.pleaseEnterEng')}
                   validate={validateStaticFields.bind(this, 'english')}
                   style={style.fieldStyle}/>
            <Field name={`_lastName`} label={t('beneficiaries.lastName')} keyboardType={'default'}
                   component={InputField} placeholder={t('beneficiaries.pleaseEnterEng')}
                   validate={validateStaticFields.bind(this, 'english')}
                   style={style.fieldStyle}/>
            <Field name={`_phoneCountryCode`} label={t('beneficiaries.phoneCode')} type={'searchable'}
                   keyboardType={'numeric'}
                   component={SelectInput} options={getPhoneCountryCode()} placeholder={t('beneficiaries.pleaseSelect')}
                   validate={validateStaticFields.bind(this, 'mandatory')}
                   style={style.fieldStyle}/>
            <Field name={`_mobile`} label={t('beneficiaries.mobile')} keyboardType={'numeric'}
                   component={InputField} placeholder={t('beneficiaries.pleaseEnter')}
                   validate={validateStaticFields.bind(this, 'mandatory')}
                   style={style.fieldStyle}/>
            <Field name={`_relationship`} label={t('beneficiaries.relationsShip')}
                   component={SelectInput} options={Util.Constants.RELATION_SHIP_LIST}
                   placeholder={t('beneficiaries.pleaseSelect')}
                   validate={validateStaticFields.bind(this, 'mandatory')}
                   style={style.fieldStyle}/>
            {
                props.values._relationship === '005' &&
                <Field name={'_other'} placeholder={t('beneficiaries.messages.5')} type={'text'}
                       keyboardType={'default'}
                       validate={validateStaticFields.bind(this, 'english')}
                       style={style.fieldStyle}
                       component={InputField}/>
            }

            {
                dynamicFields.map((field, index) => {
                    if (field.isLov) {
                        return (
                            <Field name={`${field.name}`} component={SelectInput} type={'searchable'}
                                   label={field.label}
                                   placholder={'Select'} options={field.lov}
                                   inputFieldStyle={{marginBottom: 20}}/>
                        );
                    }
                    switch (field.fieldType) {
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.STRING:
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.TEXT:
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC:
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT:
                            let keyboardType;
                            if (field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT || field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC) {
                                keyboardType = 'numeric';
                            } else {
                                keyboardType = 'default';
                            }
                            return (
                                <Field name={`${field.name}`} label={field.label} keyboardType={keyboardType}
                                       component={InputField} placeholder={field.placeholder}
                                       validate={validateDynamicField.bind(this, field)}
                                       style={style.fieldStyle}/>
                            );
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN:
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN_STRING:
                            return (
                                <View style={[style.fieldStyle, {
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                }]}>
                                    <Text size={5}>{field.label}</Text>
                                    <Field name={`${field.name}`} component={Switcher}/>
                                </View>
                            );
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE:
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE_TIME:
                            return (
                                <Field name={`${field.name}`} component={DatePicker}
                                       label={field.label} placeholder={'dd-mm-yyyy'} style={style.fieldStyle}/>
                            );
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.LOV:
                            return (
                                <Field name={`${field.name}`} component={SelectInput} label={field.label}
                                       placholder={'Select'} options={field.enumeratedValues.enumeratedValueInfo}
                                       style={style.fieldType}/>
                            );
                    }
                })
            }

        </View>
    );

};
