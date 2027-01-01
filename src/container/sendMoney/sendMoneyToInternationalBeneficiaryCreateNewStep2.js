
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {allCountries} from 'country-telephone-data';
import CountriesISO from 'country-iso-3-to-2';
import {Field} from 'formik';
import _ from 'lodash';

import styles from './sendMoney.style';
import {SelectInput} from '../../components/inputFields/SelectInput';
import FormBody from '../../components/FormBody';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Button from '../../components/ButtonV2';
import Icon from '../../components/Icons';
import {Form} from '../../components/Form';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Loader} from '../../components/Loader';

import type {SendMoneyToInternationalBeneficiaryCreateNewContextType} from './sendMoneyToInternationalBeneficiaryCreateNew';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  isValidForm: boolean,
  values: Object,
  setFieldValue(name: string, value: string): void,
};
export const SendMoneyToInternationalBeneficiaryCreateNewStep2 = (
  props: Props,
): React.Node => {

  const { AppStylesV2 } = useTheme()
  const style = useStyle(styles)
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const multiStepContext: SendMoneyToInternationalBeneficiaryCreateNewContextType =
    React.useContext(MultiStepFlowContext);
  const [loading, setLoading] = React.useState(false);
  const fullNameAlert = React.useRef();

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

  const validateStaticFields = (
    validationType:
      | 'mandatory'
      | 'email'
      | 'mobile'
      | 'english'
      | 'english-20'
      | 'english-30',
    value,
  ) => {
    let error = '';
    switch (validationType) {
      case 'mandatory':
        if (!value) {
          error = t('general.pleaseEnter');
        }
        break;
      case 'mobile':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const reg = new RegExp('^[0-9]{5,18}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
        break;
      case 'english-20':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const reg = new RegExp('^([A-Za-z ]){1,104}$');
          if (reg.test(value) === false) {
            error = t('general.messages.fullNameValidationMsg');
          }
        }
        break;
      case 'english-30':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const reg = new RegExp('^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
        break;
      case 'english':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const reg = new RegExp('^[0-9a-zA-Z_ ء-ي]{0,50}$');
          if (reg.test(value) === false) {
            error = t('beneficiaries.messages.enterValidNickname');
          }
        }
    }
    return error;
  };

  const onSubmit = (values) => {
    fullNameAlert.current.close();
    return new Promise(async (resolve, reject) => {
      const countries = _.sortBy(allCountries, (x) => x.name);
      const phoneCountryCodesList = countries.map((v, index) => ({
        label: `+${v.dialCode} - ${v.name}`,
        countryCode: v.iso2,
        value: `${v.dialCode}-${index}`,
      }));
      const _phoneCountryCode = _.find(phoneCountryCodesList, {
        countryCode: CountriesISO(
          multiStepContext.values.formValues._countryCode,
        ).toLowerCase(),
      });

      try {
        resolve();
        setLoading(true);
        const selectedCurrency =
          multiStepContext.values.formValues._currency.split('-');
        const response =
          await API.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields({
            deliveryOption: multiStepContext.values.formValues._deliveryOption,
            receiveCountry: multiStepContext.values.formValues._countryCode,
            receiveCurrency: selectedCurrency[0],
            receiveAgentID:
              selectedCurrency.length > 1 ? selectedCurrency[1] : undefined,
          });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setLoading(false);
          return;
        }
        const listToSet = response.body?.map((field) => {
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
                      ['BANKNAME', 'RECEIVERPURPOSEOFFUNDSMTSS'].indexOf(
                        field.xmlTag,
                      ) > -1
                        ? `${val.value}-${val.label}`
                        : val.value,
                  }))
                : null,
          };
        });
        const requiredDynamicFields = _.filter(listToSet, {mandatory: true});

        //extract dynamic fields label to use them in confirmation page
        const dynamicFieldsLabels = {};
        for (let x = 0; x < requiredDynamicFields.length; x++) {
          dynamicFieldsLabels[requiredDynamicFields[x].name] =
            requiredDynamicFields[x].label;
        }
        multiStepContext.setDynamicFieldsLabels(dynamicFieldsLabels);
        multiStepContext.setFormValues({
          details:
            requiredDynamicFields?.length === 0
              ? [
                  {
                    label: t('beneficiaries.internationalCreation.country'),
                    value: _.find(multiStepContext.values.countriesList, {
                      value: multiStepContext.values.formValues._countryCode,
                    })?.label,
                  },
                  {
                    label: 'line',
                    value: '',
                  },
                  {
                    label: t(
                      'beneficiaries.internationalCreation.deliveryOption',
                    ),
                    value: _.find(multiStepContext.values.deliveryOptions, {
                      value: multiStepContext.values.formValues._deliveryOption,
                    })?.label,
                  },
                  {
                    label: 'line',
                    value: '',
                  },
                  {
                    label: t('beneficiaries.internationalCreation.currency'),
                    value: _.find(multiStepContext.values.countryCurrencies, {
                      value: multiStepContext.values.formValues._currency,
                    })?.label,
                  },
                  {
                    label: 'line',
                    value: '',
                  },
                  {
                    label: t('beneficiaries.fullName'),
                    value: values._fullName,
                  },
                  {
                    label: 'line',
                    value: '',
                  },
                  {
                    label: t('beneficiaries.nickname'),
                    value: values._nickname || values._fullName,
                  },
                  {
                    label: 'line',
                    value: '',
                  },
                  {
                    label: t('beneficiaries.relationsShip'),
                    value: _.find(Util.Constants.MONEYGRAM_RELATIONSHIP, {
                      value: values._relationship,
                    })?.label,
                  },
                ]
              : [],
          dataToSend: {
            ...multiStepContext.values.dataToSend,
            beneficiary: {
              ...multiStepContext.values.dataToSend.beneficiary,
              accountHolderName: values._fullName,
              nickName: values._nickname || values._fullName,
              relationship: values._relationship,
              receiverPhoneCountryCode: _phoneCountryCode.value
                ? _phoneCountryCode.value.split('-')[0]
                : undefined,
            },
          },
          formValues: {
            ...multiStepContext.values.formValues,
            ...values,
          },
          dynamicFields: requiredDynamicFields,
        });
        setLoading(false);
        // if there is no requiredDynamicFields navigate to confirmation page
        if (requiredDynamicFields?.length === 0) {
          multiStepContext.setActiveStep(3);
        } else {
          multiStepContext.setActiveStep(2);
        }
      } catch (e) {
        console.error(e);
        reject();
      }
    });
  };

  const confirmFullName = () => {
    fullNameAlert.current.open();
  };

  return (
    <>
      <Form

{...getTestId('Form.7dfa8337-6732-4e4a-8360-25470b66497b')}
        enableReinitialize={false}
        initialValues={{
          _fullName: multiStepContext.values.formValues._fullName,
          _nickname: multiStepContext.values.formValues._nickname,
          _relationship: multiStepContext.values.formValues._relationship,
        }}
        onSubmit={onSubmit}>
        {({
          handleSubmit,
          isSubmitting,
          values,
          setFieldValue,
          resetForm,
          isValid,
          dirty,
        }) => {
          return (
            <FormBody

{...getTestId('FormBody.8028a0ee-dee8-47d9-b277-04113c32ef36')}
              withScroll={false}
              handleKeyboard={false}
              containerStyle={{height: '100%', paddingHorizontal: 30}}
              backgroundColor={'transparent'}>
              <Field

{...getTestId('Field.39a2ea52-96d5-4957-98e5-9ab0bab973c8')}
                name={'_fullName'}
                label={t('beneficiaries.fullName')}
                keyboardType={'default'}
                component={InputField}
                placeholder={t('beneficiaries.messages.25')}
                validate={validateStaticFields.bind(this, 'english-20')}
                style={style.fieldStyle}
                onChange={(e) => {
                  if (!e) {
                    setFieldValue('_nickname', '');
                    return;
                  }
                  setFieldValue('_nickname', e);
                }}
              />
              <View

{...getTestId('View.71b8acef-9214-434b-a706-0d072239aff1')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingTop: 5,
                }}>
                <Icon

{...getTestId('Icon.7632aed5-3211-493a-8cee-e5275e42ec9c')}
                  name={'Info'}
                  height={15}
                  width={15}
                  fill={AppStylesV2.secondary_yellow}
                  style={{marginRight: 5}}
                />
                <Text
{...getTestId('Text.00e781a9-be23-4eec-96ac-f41018c03ec9')}
 size={3} color={AppStylesV2.content_paragraph}>
                  {t('beneficiaries.messages.benFullNameAlert1')}
                </Text>
              </View>
              <Field

{...getTestId('Field.90d04751-20a2-4639-a005-d90a1c2d366d')}
                name={'_nickname'}
                label={t('beneficiaries.nickName')}
                keyboardType={'default'}
                component={InputField}
                placeholder={t('beneficiaries.nickName')}
                validate={validateStaticFields.bind(this, 'english')}
                maxLength={15}
                style={style.fieldStyle}
              />
              <Field

{...getTestId('Field.6a31aea9-b49b-44c9-a89e-e0a54f79645a')}
                name={'_relationship'}
                label={t('beneficiaries.relationsShip')}
                component={SelectInput}
                options={Util.Constants.MONEYGRAM_RELATIONSHIP}
                validate={validateStaticFields.bind(this, 'mandatory')}
                style={style.fieldStyle}
              />
              <SliderModalV2

{...getTestId('SliderModalV2.4cef70e2-5f21-4c45-8e74-cdea3711c177')}
                ref={fullNameAlert}
                snapPoint={600}
                maxHeight={550}
                autoCalculateHeight={true}
                style={{
                  backgroundColor: AppStylesV2.background_light,
                }}>
                <View

{...getTestId('View.cdf20504-7d21-4995-aa18-75bf0fe3b337')}
                  style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flex: 1,
                    marginTop: 30,
                    marginHorizontal: 30,
                  }}>
                  <Icon

{...getTestId('Icon.e0f77af5-cdb4-411b-adb9-1667df95f604')}
                    name={'Info'}
                    width={90}
                    height={90}
                    fill={AppStylesV2.primary_turquoise_500}
                  />
                  <View

{...getTestId('View.cd072244-82d7-4d81-81d7-d127f308fc6f')}
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingVertical: 15,
                    }}>
                    <Text

{...getTestId('Text.79c62c75-805e-4e75-8c54-21e91b4f1ee8')}
                      size={18}
                      weight={'bold'}
                      style={{marginBottom: 15, textAlign: 'center'}}>
                      {t('beneficiaries.messages.benFullNameAlert2')}
                    </Text>
                    <Text

{...getTestId('Text.980a22df-cbcd-43b0-bbad-c2d5e6a3cc3e')}
                      size={6}
                      weight={'regular'}
                      color={AppStylesV2.content_paragraph}
                      style={{textAlign: 'center', marginHorizontal: 15}}>
                      {t('beneficiaries.messages.benFullNameAlert3')}
                    </Text>
                  </View>
                  <View
{...getTestId('View.ea9a293c-c64e-4ab2-87e3-4baf9724e352')}
 style={{width: '100%'}}>
                    <Button
                      label={t('moneyGram.confirm')}
                      action={() => {
                        fullNameAlert.current.close();
                        handleSubmit();
                      }}
                      type={'primary'}
                      loading={loading}
                      disabled={loading}
                    />
                    <PageSpace
{...getTestId('PageSpace.644c30f6-eafe-4aa0-9344-47843c02cc19')}
 />
                    <Button
                      label={t('general.edit')}
                      action={() => fullNameAlert.current.close()}
                      type={'tertiary'}
                      disabled={loading}
                    />
                  </View>
                </View>
              </SliderModalV2>
              <Button
                label={t('beneficiaries.next')}
                action={confirmFullName}
                style={{marginTop: 'auto', marginBottom: 30}}
              />
            </FormBody>
          );
        }}
      </Form>
      <Loader
{...getTestId('Loader.e222f4a7-3dee-43cf-a3cd-37349906c229')}
 visible={loading} />
    </>
  );
};
