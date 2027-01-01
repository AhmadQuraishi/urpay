
import getTestId from 'urpay/utils/getTestId';
import React, {useRef} from 'react';
import {useDispatch} from 'react-redux';
import _ from 'lodash';
import {Field} from 'formik';
import {useTranslation} from 'react-i18next';

import {Loader} from '../../components/Loader';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import styles from './sendMoney.style';
import Button from '../../components/ButtonV2';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import type {SendMoneyToInternationalBeneficiaryCreateNewContextType} from './sendMoneyToInternationalBeneficiaryCreateNew';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

export type InternationalStaticFields = {
  _countryCode: string,
  _currency: string,
  _deliveryOption: string,
  _iban?: string, //this is in case of bank deposit
  _nickname: string,
  _fullName: string,
  _mobile: string,
  _phoneCountryCode: string,
  _relationship: string,
  accountNumber?: string,
  BANKNAME?: string,
  _other: string,
};

type Props = {};
export const SendMoneyToInternationalBeneficiaryCreateNewStep1 = (
  props: Props,
): * => {

  const { AppStylesV2 } = useTheme()
  const style = useStyle(styles)
  const multiStepContext: SendMoneyToInternationalBeneficiaryCreateNewContextType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [loading, setLoading] = React.useState(true);
  const [countriesList, setCountriesList] = React.useState(null);
  const [deliveryOptions, setDeliveryOptions] = React.useState(null);
  const [countryCurrencies, setCountryCurrencies] = React.useState(null);
  const currentSelectedCountry = React.useRef(null);
  const currentSelectedDelivery = React.useRef(null);
  const resetFormRef = useRef(null);

  React.useEffect(() => {
    getCountriesList().then();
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
    countryCode?: string,
    deliveryID?: string,
    currency?: string,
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
          const newLabel = Util.Functions.GetDeliveryOptionLabelValue(
            countryCode,
            found.deliveryOption.trim(),
          );
          deliveriesList.push({
            label:
              newLabel !== found.deliveryOption
                ? newLabel
                : found.deliveryOptionName,
            value: found.deliveryOption,
          });
        }
      }
      if (deliveryID === undefined) {
        setDeliveryOptions(deliveriesList);
        setCountryCurrencies(null);
      } else if (currency === undefined) {
        const selectedDelivery = deliveriesGroup[deliveryID];
        const currenciesList = selectedDelivery?.map((x) => {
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
      error = t('beneficiaries.messages.22');
    }
    return error;
  };

  const onSubmit = (values) => {
    return new Promise(async (resolve, reject) => {
      const selectedCurrency = values._currency.split('-');
      try {
        resolve();
        multiStepContext.setFormValues({
          countriesList: countriesList,
          deliveryOptions: deliveryOptions,
          countryCurrencies: countryCurrencies,
          dataToSend: {
            beneficiary: {
              countryCode: values._countryCode,
              receiverCurrency: selectedCurrency[0],
              isLocal: false,
            },
            moneyGram: {
              agentId:
                selectedCurrency.length > 1 ? selectedCurrency[1] : undefined,
              deliveryOption: values._deliveryOption,
            },
          },
          formValues: {
            ...multiStepContext.values.formValues,
            ...values,
          },
        });
        multiStepContext.setActiveStep(1);
      } catch (e) {
        console.error(e);
        reject();
      }
    });
  };

  return (
    <>
      <Form

{...getTestId('Form.4cdfc573-338d-467a-a615-95a2cb72ca74')}
        enableReinitialize={false}
        initialValues={{
          _countryCode: '',
          _currency: '',
          _deliveryOption: '',
        }}
        onSubmit={onSubmit}
        style={{marginHorizontal: AppStylesV2.page_padding}}>
        {({
          handleSubmit,
          isSubmitting,
          values,
          setFieldValue,
          resetForm,
          isValid,
          dirty,
        }) => {
          //check if country is changed to get related data
          resetFormRef.current = resetForm;
          if (
            values._countryCode &&
            values._countryCode !== currentSelectedCountry.current
          ) {
            currentSelectedCountry.current = values._countryCode;
            currentSelectedDelivery.current = null;
            setFieldValue('_deliveryOption', '');
            setFieldValue('_currency', '');
            getDataRelatedToCountry(values._countryCode);
          } else if (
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

{...getTestId('FormBody.aad2a1d1-ad52-455f-8215-f32231d8a901')}
              withScroll={false}
              handleKeyboard={false}
              containerStyle={{
                height: '100%',
                paddingHorizontal: 30,
              }}
              backgroundColor={'transparent'}>
              <>
                <Field

{...getTestId('Field.aa1cd0f5-404a-4d03-b334-3598ac6e9241')}
                  name={'_countryCode'}
                  validate={validateFields}
                  label={t('beneficiaries.internationalCreation.country')}
                  placeholder={t('beneficiaries.messages.41')}
                  type={'searchable'}
                  style={style.fieldStyle}
                  disabled={countriesList === null}
                  isCountryList={true}
                  component={SelectInput}
                  options={countriesList}
                />
                <Field

{...getTestId('Field.af110193-f471-45d0-8ebb-7068f2b656ac')}
                  name={'_deliveryOption'}
                  validate={validateFields}
                  label={t(
                    'beneficiaries.internationalCreation.deliveryOption',
                  )}
                  placeholder={t('beneficiaries.messages.42')}
                  style={style.fieldStyle}
                  disabled={deliveryOptions === null}
                  component={SelectInput}
                  isFirstAutoSelected={true}
                  options={deliveryOptions || []}
                />
                <Field

{...getTestId('Field.71ed6153-77ef-43b3-9202-20822514e99b')}
                  name={'_currency'}
                  validate={validateFields}
                  label={t('beneficiaries.internationalCreation.currency')}
                  placeholder={t('beneficiaries.messages.43')}
                  type={'native'}
                  style={style.fieldStyle}
                  disabled={countryCurrencies === null}
                  component={SelectInput}
                  options={countryCurrencies || []}
                  isFirstAutoSelected={true}
                />
              </>
              <Button
                label={t('beneficiaries.next')}
                action={handleSubmit}
                style={{marginTop: 'auto', marginBottom: 30}}
              />
            </FormBody>
          );
        }}
      </Form>
      <Loader
{...getTestId('Loader.c3cbb914-916d-43d4-ade8-ac98428f7559')}
 visible={loading} />
    </>
  );
};
