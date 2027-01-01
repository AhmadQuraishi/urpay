// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import API from '../../api';
import {Field} from 'formik';
import styles from './sendMoney.style';
import {SelectInput} from '../../components/inputFields/SelectInput';
import FormBody from '../../components/FormBody';
import Switcher from '../../components/inputFields/Switcher';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import {DatePicker} from '../../components/inputFields/DatePicker';
import {useTranslation} from 'react-i18next';
import type {SendMoneyToInternationalBeneficiaryCreateNewContextType} from './sendMoneyToInternationalBeneficiaryCreateNew';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Button from '../../components/ButtonV2';
import {Form} from '../../components/Form';
import {Util} from 'urpay/utils';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  isValidForm: boolean,
  values: Object,
  setFieldValue(name: string, value: string): void,
};
export const SendMoneyToInternationalBeneficiaryCreateNewDynamicFields = (
  props: Props
): React.Node => {
  const style = useStyle(styles);
  const {t} = useTranslation();
  const multiStepContext: SendMoneyToInternationalBeneficiaryCreateNewContextType =
    React.useContext(MultiStepFlowContext);

  React.useEffect(() => {}, []);

  const validateDynamicField = (field, value) => {
    let error = '';
    const reg = new RegExp(field.validation);
    if (reg.test(value) === false) {
      error = t('beneficiaries.messages.35');
    }
    if (!value && field.mandatory === true) {
      if (field.isLov) {
        error = t('beneficiaries.pleaseSelect');
      } else {
        error = t('beneficiaries.pleaseEnter');
      }
    }
    /** if the filed is LOV we have to not check the length
    because of previous concatenation **/
    if (!field.isLov) {
      if (
        value &&
        (value.length > field.maxLength || value.length < field.minLength)
      ) {
        error = t('beneficiaries.messages.35');
      }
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

  const onSubmit = (values) => {
    return new Promise(async (resolve, reject) => {
      //extract dynamic fields from values
      const dynamicFields = getDynamicFields(values);
      try {
        resolve();
        multiStepContext.setFormValues({
          details: [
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
              label: t('beneficiaries.internationalCreation.deliveryOption'),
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
              value: multiStepContext.values.formValues._fullName,
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('beneficiaries.nickname'),
              value:
                multiStepContext.values.formValues._nickname ||
                multiStepContext.values.formValues._fullName,
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('beneficiaries.relationsShip'),
              value: _.find(Util.Constants.MONEYGRAM_RELATIONSHIP, {
                value: multiStepContext.values.formValues._relationship,
              })?.label,
            },
            {
              label: 'line',
              value: '',
            },
            ...(dynamicFields
              ? dynamicFields.map((key) => {
                  const objKey = Object.keys(key)[0];
                  if (objKey === 'accountNumber') {
                    return {
                      label: t('beneficiaries.accountNumber'),
                      value: key[objKey],
                    };
                  }
                  return {
                    label: multiStepContext?.dynamicFieldsLabels[objKey],
                    value:
                      ['BANKNAME', 'RECEIVERPURPOSEOFFUNDSMTSS'].indexOf(
                        objKey
                      ) > -1
                        ? key[objKey].split('-')[1]
                        : key[objKey],
                  };
                })
              : []),
          ],
          dataToSend: {
            ...multiStepContext.values.dataToSend,
            // TODO: Check with Salama handle BANKNAME case
            // beneficiary: {
            //   ...multiStepContext.values.dataToSend.beneficiary,
            //   branchName: values.BANKNAME
            //     ? values.BANKNAME.split('-')[1]
            //     : undefined,
            // },
            moneyGram: {
              ...multiStepContext.values.dataToSend.moneyGram,
              dynamicFields: {
                keyValuePair: dynamicFields?.map((item) => {
                  const objKey = Object.keys(item)[0];
                  if (objKey === 'RECEIVERPURPOSEOFFUNDSMTSS') {
                    return {[`${objKey}`]: item[objKey].split('-')[0]};
                  }
                  return item;
                }),
              },
              iban: values.accountNumber ? values.accountNumber : undefined,
            },
          },
          // TODO: check this
          formValues: {
            ...multiStepContext.values.formValues,
            dynamicFields: {
              keyValuePair: dynamicFields?.map((item) => {
                const objKey = Object.keys(item)[0];
                if (objKey === 'RECEIVERPURPOSEOFFUNDSMTSS') {
                  return {[`${objKey}`]: item[objKey].split('-')[0]};
                }
                return item;
              }),
            },
          },
        });
        multiStepContext.setActiveStep(3);
      } catch (e) {
        console.error(e);
        reject();
      }
    });
  };

  return (
    <Form
      {...getTestId('Form.a5955224-27d2-4cca-bc69-6fa45aab743f')}
      enableReinitialize={false}
      initialValues={{}}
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
            {...getTestId('FormBody.78e14306-42f7-4aea-abe5-3ac3436d6e55')}
            withScroll={false}
            handleKeyboard={false}
            containerStyle={{
              height: '100%',
              paddingHorizontal: 30,
            }}
            backgroundColor={'transparent'}>
            {multiStepContext.values.dynamicFields?.map((field, index) => {
              if (field.isLov) {
                return (
                  <Field
                    {...getTestId('Field.ea1c7547-7898-4eb0-82e0-7d000e63a331')}
                    name={`${field.name}`}
                    component={SelectInput}
                    type={'searchable'}
                    label={field.label}
                    placholder={t('beneficiaries.select')}
                    validate={validateDynamicField.bind(this, field)}
                    options={field.lov}
                    style={style.fieldStyle}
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
                    field.fieldType ===
                      API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT ||
                    field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC
                  ) {
                    keyboardType = 'numeric';
                  } else {
                    keyboardType = 'default';
                  }
                  return (
                    <Field
                      {...getTestId(
                        'Field.7d619161-65a8-44c6-9473-d385cf482cc8'
                      )}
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
                      {...getTestId(
                        'View.f51a57c1-aab1-492f-a2ea-db19c37c8d6f'
                      )}
                      style={[
                        style.fieldStyle,
                        {
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        },
                      ]}>
                      <Text
                        {...getTestId(
                          'Text.65315ca6-a9bc-4476-a558-06f7dc2f79be'
                        )}
                        size={5}>
                        {field.label}
                      </Text>
                      <Field
                        {...getTestId(
                          'Field.30840726-1138-4c2c-8247-ed0c26ccf578'
                        )}
                        name={`${field.name}`}
                        component={Switcher}
                      />
                    </View>
                  );
                case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE:
                case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE_TIME:
                  return (
                    <Field
                      {...getTestId(
                        'Field.4efebc30-0b30-42f6-8ffc-cdf263a74107'
                      )}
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
                      {...getTestId(
                        'Field.53bd3435-0298-4f75-81a1-4ca1cd4aa49d'
                      )}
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
            <Button
              label={t('beneficiaries.next')}
              action={handleSubmit}
              style={{marginTop: 'auto', marginBottom: 30}}
            />
          </FormBody>
        );
      }}
    </Form>
  );
};
