
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {Field} from 'formik';
import _ from 'lodash';

import {Beneficiaries_SendMoney_Context} from './index';
import {Loader} from '../../components/Loader';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import style from './style';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {InternationalTransfer_DynamicFields} from './international.dynamicFields';
import Button from '../../components/ButtonV2';
import {PrivateRoutes} from '../../routes/RoutesList';
import type {Beneficiaries_SendMoney_Context_Type} from './index';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';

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
  _other: string,
};

type Props = {};
export const InternationalTransfer = (props: Props): * => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const deliveriesList = React.useRef([]);
  const Beneficiaries_SendMoney_States: Beneficiaries_SendMoney_Context_Type =
    React.useContext(Beneficiaries_SendMoney_Context);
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
      const response = await API.API_Calls.MoneyGram.getMoneyGramLookup({
        returnCountriesList: true,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }

      //setup dropdown options
      let countriesList = response.body.countriesList.map((country) => ({
        label: country.countryName,
        value: country.countryCode,
      }));
      countriesList = Util.Functions.Fil(countriesList);
      setCountriesList(countriesList);
      setDeliveryOptions(null);
      setCountryCurrencies(null);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getDataRelatedToCountry = async (
    countryCode: string,
    deliveryID: string,
    currency: string,
  ) => {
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
      if (
        currenciesResponse.withError === true ||
        deliveryOptionsResponse.withError === true
      ) {
        dispatch(
          SetToast(
            API.getErrorMessage(
              currenciesResponse.errorCode || deliveryOptionsResponse.errorCode,
            ),
            'danger',
          ),
        );
        setLoading(false);
        return;
      }

      const deliveriesGroup = _.groupBy(
        currenciesResponse.body.countryCurrenciesList,
        (x) => x.deliveryOption,
      );
      const deliveriesList = [];
      for (const deliveryKey in deliveriesGroup) {
        const found = _.find(deliveryOptionsResponse.body.deliveryOptionsList, {
          deliveryOption: deliveryKey,
        });
        if (found) {
          deliveriesList.push({
            label: found.deliveryOptionName,
            value: found.deliveryOption,
          });
        }
      }
      if (deliveryID === undefined) {
        setDeliveryOptions(deliveriesList);
        setCountryCurrencies(null);
      } else if (currency === undefined) {
        const selectedDelivery = deliveriesGroup[deliveryID];
        const currenciesList = selectedDelivery.map((x) => {
          if (x.receiveAgentId) {
            return {
              label: `${x.receiveCurrency?.toUpperCase()} - ${
                x.receiveAgentAbbreviation
              }`,
              value: `${x.receiveCurrency}-${x.receiveAgentId}`,
            };
          } else {
            return {
              label: x.receiveCurrency?.toUpperCase(),
              value: x.receiveCurrency,
            };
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
      error = t('general.pleaseEnter');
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
        navigation.push(
          PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM,
          {
            type: 'moneygram',
            pageTitle: t('moneyGram.confirm'),
            profileShowingName: values._nickname,
            profileShowingLetters: `${values._firstName} ${values._lastName}`,
            details: [
              {label: t('beneficiaries.nickname'), value: values._nickname},
              {
                label: t('beneficiaries.countryCode'),
                value: values._countryCode,
              },
              {
                label: t('beneficiaries.fullName'),
                value: `${values._firstName} ${values._lastName}`,
              },
              {label: t('beneficiaries.mobile'), value: values._mobile},
              {
                label: t('beneficiaries.internationalCreation.deliveryOption'),
                value: _.find(deliveryOption, {value: values._deliveryOption})
                  .label,
              },
              {
                label: t('beneficiaries.internationalCreation.currency'),
                value: _.find(countryCurrencies, {value: values._currency})
                  .label,
              },
              {
                label: t('beneficiaries.relationsShip'),
                value:
                  values._relationship === '005'
                    ? values._other
                    : _.find(Util.Constants.RELATION_SHIP_LIST, {
                        value: values._relationship,
                      }).label,
              },
              ,
              ...(values?.accountNumber
                ? [
                    {
                      label: 'Account Number',
                      value: values.accountNumber,
                    },
                  ]
                : []),
              ...(dynamicFields
                ? dynamicFields.map((key) => {
                    const objKey = Object.keys(key)[0];
                    return {
                      label: objKey,
                      value:
                        objKey === 'BANKNAME'
                          ? key[objKey].split('-')[1]
                          : key[objKey],
                    };
                  })
                : []),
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
              receiverPhoneCountryCode: values._phoneCountryCode
                ? values._phoneCountryCode.split('-')[0]
                : undefined,
              type: API.CONSTANTS.BENEFICIARIES_TYPE.INTERNATIONAL,
              agentId:
                selectedCurrency.length > 1 ? selectedCurrency[1] : undefined,
              iban: values.accountNumber ? values.accountNumber : undefined,
              bankIdentifier: values.BANKNAME
                ? values.BANKNAME.split('-')[0]
                : undefined,
              branchName: values.BANKNAME
                ? values.BANKNAME.split('-')[1]
                : undefined,
              dynamicFields: {
                keyValuePair: dynamicFields,
              },
            },
          },
        );
      } catch (e) {
        console.error(e);
        reject();
      }
    });
  };

  if (Beneficiaries_SendMoney_States.selectedTransferType === 0) {
    return null;
  }

  return (
    <>
      <Form

{...getTestId('Form.3f372f59-c53b-4de8-8820-cf6461a4a02d')}
        enableReinitialize={false}
        initialValues={{
          _countryCode: '',
          _currency: '',
          _deliveryOption: '',
        }}
        onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, values, setFieldValue}) => {
          //check if country is changed to get related data
          if (
            values._countryCode &&
            values._countryCode !== currentSelectedCountry.current
          ) {
            currentSelectedCountry.current = values._countryCode;
            getDataRelatedToCountry(values._countryCode);
            setFieldValue('_currency', '');
            setFieldValue('_deliveryOption', '');
          }
          if (
            values._deliveryOption &&
            values._deliveryOption !== currentSelectedDelivery.current
          ) {
            currentSelectedDelivery.current = values._deliveryOption;
            setFieldValue('_currency', '');
            getDataRelatedToCountry(
              values._countryCode,
              values._deliveryOption,
            );
          }

          return (
            <FormBody
{...getTestId('FormBody.66142960-c3c0-49dc-9f14-c3ff86654346')}
 handleKeyboard={true} backgroundColor={'transparent'}>
              <Field

{...getTestId('Field.7c209ff4-3be8-40b9-a107-6833a0c25715')}
                name={'_countryCode'}
                validate={validateFields}
                label={t('beneficiaries.internationalCreation.country')}
                placeholder={t('beneficiaries.pleaseSelect')}
                type={'searchable'}
                style={style.fieldStyle}
                disabled={countriesList === null}
                component={SelectInput}
                options={countriesList}
              />
              <Field

{...getTestId('Field.466d955f-6489-4909-8ff7-5727fcee3ccc')}
                name={'_deliveryOption'}
                label={t('beneficiaries.internationalCreation.deliveryOption')}
                placeholder={t('beneficiaries.pleaseSelect')}
                style={style.fieldStyle}
                disabled={deliveryOption === null}
                component={SelectInput}
                options={deliveryOption || []}
              />
              <Field

{...getTestId('Field.47d10429-2848-425a-bf87-413392d72ca1')}
                name={'_currency'}
                label={t('beneficiaries.internationalCreation.currency')}
                placeholder={t('beneficiaries.pleaseSelect')}
                type={'native'}
                style={style.fieldStyle}
                disabled={countryCurrencies === null}
                component={SelectInput}
                options={countryCurrencies || []}
              />
              {values._currency !== '' && (
                <InternationalTransfer_DynamicFields

{...getTestId('InternationalTransfer_DynamicFields.e5aee75d-bada-49a7-ae53-74add7fd7154')}
                  values={values}
                  setFieldValue={setFieldValue}
                />
              )}
              <Button
                label={t('beneficiaries.next')}
                action={handleSubmit}
                style={{marginTop: 50}}
              />
            </FormBody>
          );
        }}
      </Form>
      <Loader
{...getTestId('Loader.36164d08-f0e7-4c69-bbf1-5e7c9c2bcbac')}
 visible={loading} />
    </>
  );
};
