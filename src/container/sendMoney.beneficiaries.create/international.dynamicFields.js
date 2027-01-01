// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import {allCountries} from 'country-telephone-data';
import CountriesISO from 'country-iso-3-to-2';
import {Field} from 'formik';
import {useTranslation} from 'react-i18next';

import {ActivityIndicator} from '../../components/ActivityIndicator';
import style from './style';
import {SelectInput} from '../../components/inputFields/SelectInput';
import Switcher from '../../components/inputFields/Switcher';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import {DatePicker} from '../../components/inputFields/DatePicker';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  values: Object,
  setFieldValue(name: string, value: string): void,
};
export const InternationalTransfer_DynamicFields = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const [dynamicFields, setDynamicFields] = React.useState(null);

  React.useEffect(() => {
    getDynamicFields();
  }, [props.values._currency]);

  React.useEffect(() => {
    if (props.values._countryCode) {
      const countries = _.sortBy(allCountries, (x) => x.name);
      const phoneCountryCodesList = countries.map((v, index) => ({
        label: `+${v.dialCode} - ${v.name}`,
        countryCode: v.iso2,
        value: `${v.dialCode}-${index}`,
      }));
      const obj = _.find(phoneCountryCodesList, {
        countryCode: CountriesISO(props.values._countryCode).toLowerCase(),
      });
      if (obj) {
        props.setFieldValue('_phoneCountryCode', obj.value);
      }
    }
  }, [dynamicFields]);

  const labels = (label) => {
    switch (label) {
      case 'Bank Name':
        return t('beneficiaries.bankName');
      case 'Bank Account Number':
        return t('beneficiaries.bankAccNum');
      case 'Purpose of Transaction':
        return t('beneficiaries.PurposeOfTrans');
      default:
        return label;
    }
  };

  const getDynamicFields = async () => {
    try {
      setDynamicFields(null);
      const selectedCurrency = props.values._currency.split('-');
      const response =
        await API.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields({
          deliveryOption: props.values._deliveryOption,
          receiveCountry: props.values._countryCode,
          receiveCurrency: selectedCurrency[0],
          receiveAgentID:
            selectedCurrency.length > 1 ? selectedCurrency[1] : undefined,
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      const listToSet = response.body.map((field) => {
        return {
          name: field.xmlTag,
          visibility: field.visibility,
          mandatory:
            field.visibility ===
            API.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED,
          label: field.fieldLabel,
          order: field.displayOrder,
          maxLength: field.fieldMax,
          minLength: field.fieldMin,
          fieldType: field.dataType,
          isLov: field.enumerated === true,
          validation: field.validationRegEx,
          placeholder: field.exampleFormat,
          lov:
            field.enumerated === true
              ? field.enumeratedValues.enumeratedValueInfo.map((val) => ({
                  label: labels(val.label),
                  value:
                    field.xmlTag === 'BANKNAME'
                      ? `${val.value}-${val.label}`
                      : val.value,
                }))
              : null,
        };
      });
      const ls = _.filter(listToSet, {mandatory: true});
      setDynamicFields(ls);
    } catch (e) {
      console.error(e);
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
    if (
      value &&
      (value.length > field.maxLength || value.length < field.minLength)
    ) {
      error = 'Please enter a valid value';
    }
    return error;
  };

  const getPhoneCountryCode = () => {
    const countries = _.sortBy(allCountries, (x) => x.name);
    return countries.map((v, index) => ({
      label: `+${v.dialCode} - ${v.name}`,
      value: `${v.dialCode}-${index}`,
    }));
  };

  const validateStaticFields = (
    validationType:
      | 'mandatory'
      | 'email'
      | 'english'
      | 'english-20'
      | 'english-30',
    value
  ) => {
    let error;
    switch (validationType) {
      case 'mandatory':
        if (!value) {
          error = t('beneficiaries.pleaseEnter');
        }
        break;
      case 'english-20':
        if (!value) {
          error = 'Please enter';
        } else {
          const reg = new RegExp('^[0-9a-zA-Z_ ]{0,20}$');
          if (reg.test(value) === false) {
            error = 'Please enter a valid value';
          }
        }
        break;
      case 'english-30':
        if (!value) {
          error = 'Please enter';
        } else {
          const reg = new RegExp('^[0-9a-zA-Z_ ]{0,30}$');
          if (reg.test(value) === false) {
            error = 'Please enter a valid value';
          }
        }
        break;
      case 'english':
        if (!value) {
          error = 'Please enter';
        } else {
          const reg = new RegExp('^[0-9a-zA-Z_ ]{0,50}$');
          if (reg.test(value) === false) {
            error = 'Please enter a valid value';
          }
        }
    }
    return error;
  };

  if (dynamicFields === null) {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.d25d26be-8769-4884-9e90-a410018d28f0')}
        color={AppStylesV2.primary}
      />
    );
  }
  return (
    <View {...getTestId('View.3eccf156-791b-4f46-a896-2f2ee961e3a0')}>
      <Field
        {...getTestId('Field.623af312-963e-4e55-a956-15606aac6d7d')}
        name={'_nickname'}
        label={t('beneficiaries.nickname')}
        keyboardType={'default'}
        component={InputField}
        placeholder={t('beneficiaries.pleaseEnter')}
        validate={validateStaticFields.bind(this, 'english')}
        maxLength={15}
        style={style.fieldStyle}
      />
      <Field
        {...getTestId('Field.aac9484d-154a-47a4-876a-787db5d78135')}
        name={'_firstName'}
        label={t('beneficiaries.firstName')}
        keyboardType={'default'}
        component={InputField}
        placeholder={t('beneficiaries.pleaseEnter')}
        validate={validateStaticFields.bind(this, 'english-20')}
        style={style.fieldStyle}
      />
      <Field
        {...getTestId('Field.4241bff5-3096-4205-a20d-cde28705535f')}
        name={'_lastName'}
        label={t('beneficiaries.lastName')}
        keyboardType={'default'}
        component={InputField}
        placeholder={t('beneficiaries.pleaseEnter')}
        validate={validateStaticFields.bind(this, 'english-30')}
        style={style.fieldStyle}
      />
      <Field
        {...getTestId('Field.c6f3f584-21a5-4556-a62d-6980fcab20a1')}
        name={'_phoneCountryCode'}
        label={t('beneficiaries.phoneCode')}
        type={'searchable'}
        keyboardType={'numeric'}
        component={SelectInput}
        options={getPhoneCountryCode()}
        placeholder={t('beneficiaries.pleaseSelect')}
        validate={validateStaticFields.bind(this, 'mandatory')}
        style={style.fieldStyle}
      />
      <Field
        {...getTestId('Field.88ac033c-a1a5-4937-b2d1-9c7f7b545808')}
        name={'_mobile'}
        label={t('beneficiaries.mobile')}
        keyboardType={'numeric'}
        component={InputField}
        placeholder={t('beneficiaries.pleaseEnter')}
        validate={validateStaticFields.bind(this, 'mandatory')}
        style={style.fieldStyle}
      />
      <Field
        {...getTestId('Field.0f65a488-7ab9-4cd9-8b24-4b93fcbaec85')}
        name={'_relationship'}
        label={t('beneficiaries.relationsShip')}
        component={SelectInput}
        options={Util.Constants.RELATION_SHIP_LIST}
        placeholder={t('beneficiaries.pleaseSelect')}
        validate={validateStaticFields.bind(this, 'mandatory')}
        style={style.fieldStyle}
      />
      {props.values._relationship === '005' && (
        <Field
          {...getTestId('Field.33f6fb37-c80c-4349-a8b0-4e46c0308abb')}
          name={'_other'}
          placeholder={t('beneficiaries.messages.5')}
          type={'text'}
          keyboardType={'default'}
          validate={validateStaticFields.bind(this, 'english')}
          style={style.fieldStyle}
          component={InputField}
        />
      )}

      {dynamicFields.map((field, index) => {
        if (field.isLov) {
          return (
            <Field
              {...getTestId('Field.69ea10d2-7d3f-445b-abba-b64a42709eb5')}
              name={`${field.name}`}
              component={SelectInput}
              type={'searchable'}
              label={field.label}
              placholder={'Select'}
              options={field.lov}
              inputFieldStyle={{marginBottom: 20}}
            />
          );
        }
        switch (field.fieldType) {
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.STRING:
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.TEXT:
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC:
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT:
            let keyboardType;
            if (
              field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT ||
              field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC
            ) {
              keyboardType = 'numeric';
            } else {
              keyboardType = 'default';
            }
            return (
              <Field
                {...getTestId('Field.b134ca1e-3d82-419b-add4-01af9fe81625')}
                name={`${field.name}`}
                label={field.label}
                keyboardType={keyboardType}
                component={InputField}
                placeholder={field.placeholder}
                validate={validateDynamicField.bind(this, field)}
                style={style.fieldStyle}
              />
            );
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN:
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN_STRING:
            return (
              <View
                {...getTestId('View.ebf83f60-feaa-448f-81a1-d8bdc0403809')}
                style={[
                  style.fieldStyle,
                  {
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  },
                ]}>
                <Text
                  {...getTestId('Text.18897bc1-dd3a-4ce7-91db-106ab5fcac82')}
                  size={5}>
                  {field.label}
                </Text>
                <Field
                  {...getTestId('Field.9ae7e041-8b80-40a6-90fc-672a6409f47e')}
                  name={`${field.name}`}
                  component={Switcher}
                />
              </View>
            );
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE:
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE_TIME:
            return (
              <Field
                {...getTestId('Field.69937185-6603-44d3-b723-c18e408f9667')}
                name={`${field.name}`}
                component={DatePicker}
                label={field.label}
                placeholder={'dd-mm-yyyy'}
                style={style.fieldStyle}
              />
            );
          case API.CONSTANTS.MONEYGRAM_DATA_TYPES.LOV:
            return (
              <Field
                {...getTestId('Field.2858664f-1afd-4386-98a8-05051effda57')}
                name={`${field.name}`}
                component={SelectInput}
                label={field.label}
                placholder={t('beneficiaries.select')}
                options={field.enumeratedValues.enumeratedValueInfo}
                style={style.fieldType}
              />
            );
        }
      })}
    </View>
  );
};
