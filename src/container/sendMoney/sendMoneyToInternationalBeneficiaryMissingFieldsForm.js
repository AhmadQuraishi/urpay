
import getTestId from 'urpay/utils/getTestId';
import {useTranslation} from 'react-i18next';
import {Field} from 'formik';
import moment from 'moment';

// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import _ from 'lodash';

import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {SelectInput} from '../../components/inputFields/SelectInput';
import Button from '../../components/ButtonV2';
import InputField from '../../components/inputFields/TextInputField';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import style from '../sendMoney.beneficiaries.create/style';
import {DatePicker} from '../../components/inputFields/DatePicker';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Icon from '../../components/Icons';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToInternationalBeneficiaryMissingFieldsForm = (
  props: Props,
): * => {
  
  const { AppStylesV2 } = useTheme()
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [loading, setLoading] = React.useState(false);
  const [countriesList, setCountriesList] = React.useState(null);
  const [beneficiaryDetails, setBeneficiaryDetails] = React.useState(null);
  const multiStepContext = React.useContext(MultiStepFlowContext);

  React.useEffect(() => {
    getBeneficiaryDetails();
    getCountriesList();
  }, []);

  const onSubmit = (values) => {
    return new Promise(async (resolve) => {
      try {
        const response = await API.API_Calls.Beneficiaries.AmendBeneficiary({
          beneficiaryId: beneficiaryDetails.beneficiaryId,
          AMLReferenceId: beneficiaryDetails.amlReferenceId,
          citizenship: values.nationality,
          dateOfBirth: `${moment(values.dateOfBirth)
            .local('en')
            .format('YYYY-MM-DD')}`,
          firstName: values.firstName,
          lastName: values.lastName,
          middleName: values.middleName,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          multiStepContext.close();
          return resolve();
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      multiStepContext.close();
      return resolve();
    });
  };

  const validateFields = (value) => {
    let error;
    if (!value) {
      error = t('beneficiaries.messages.22');
    }
    return error;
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
          // const reg = new RegExp('^[a-zA-Z][a-zA-Z`\\-\\. ]{0,50}'); // previous validation
          const engReg = new RegExp('^[a-zA-z]*$');
          const reg = new RegExp(
            '^(\\S){1,40}(\\s(\\S){1}(\\S|\\s){0,38}(\\S){1}){1}$',
          );
          /*let fullName = value.split(' ');
          if (fullName[1].length == 0) {
            error = 'Please enter a valid full name';
          }*/
          if (
            reg.test(value) === false ||
            engReg.test(value.replace(/\s/g, '')) === false
          ) {
            error = t('general.messages.fullNameValidation');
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
          const reg = new RegExp('^[a-zA-Z]{0,50}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
    }
    return error;
  };

  const getBeneficiaryDetails = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: multiStepContext.beneficiaryId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }
      setLoading(false);
      setBeneficiaryDetails({
        beneficiaryId: multiStepContext.beneficiaryId,
        amlReferenceId: response.body.AMLReferenceId,
        firstName: response.body.firstName,
        lastName: response.body.lastName,
      });
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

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
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  return (
    <View
{...getTestId('View.605d2b14-2bf9-4f46-bbe2-6efc4ff95146')}
 style={{marginHorizontal: 10}}>
      <PageSpace
{...getTestId('PageSpace.4071ed70-abb4-4e90-923e-856366a18655')}
 />
      {countriesList === null || beneficiaryDetails === null ? (
        <ActivityIndicator
{...getTestId('ActivityIndicator.548c24ff-1027-4537-91ab-6d2f3fbc0d62')}
 />
      ) : (
        <Form

{...getTestId('Form.3d7d094e-69a6-474e-8e49-ca3dd38b82f7')}
          enableReinitialize={false}
          initialValues={{
            firstName: beneficiaryDetails.firstName,
            middleName: '',
            lastName: beneficiaryDetails.lastName,
            nationality: '',
            dateOfBirth: '',
          }}
          onSubmit={onSubmit}
          style={{marginHorizontal: AppStylesV2.page_padding}}>
          {({handleSubmit, isSubmitting, values, setFieldValue, resetForm}) => {
            return (
              <FormBody

{...getTestId('FormBody.3f64eaad-85e9-4547-9427-84ecad0c79aa')}
                withScroll={false}
                handleKeyboard={false}
                backgroundColor={'transparent'}
                containerStyle={
                  {
                    // marginHorizontal: AppStylesV2.page_padding,
                  }
                }>
                <Field

{...getTestId('Field.83c5f9d5-b1ab-4176-85ad-7667e4fa4b0f')}
                  name={'firstName'}
                  label={t('moneyGram.firstName')}
                  keyboardType={'default'}
                  component={InputField}
                  placeholder={t('beneficiaries.pleaseEnter')}
                  validate={validateStaticFields.bind(this, 'english-30')}
                  style={style.fieldStyle}
                />
                <Field

{...getTestId('Field.9b407b61-f137-484c-8f16-5f8b8670ee0d')}
                  name={'middleName'}
                  label={t('moneyGram.middleName')}
                  keyboardType={'default'}
                  component={InputField}
                  placeholder={t('beneficiaries.pleaseEnter')}
                  validate={validateStaticFields.bind(this, 'english-30')}
                  style={style.fieldStyle}
                />
                <Field

{...getTestId('Field.479d3a20-9023-407a-8540-23bad954b82e')}
                  name={'lastName'}
                  label={t('moneyGram.lastName')}
                  keyboardType={'default'}
                  component={InputField}
                  placeholder={t('beneficiaries.pleaseEnter')}
                  validate={validateStaticFields.bind(this, 'english-30')}
                  style={style.fieldStyle}
                />
                <Field

{...getTestId('Field.3f7bc640-cd6d-4df8-8a2a-15242a95c036')}
                  name={'nationality'}
                  validate={validateFields}
                  label={t('beneficiaries.nationality')}
                  placeholder={t('general.pleaseSelect')}
                  type={'searchable'}
                  style={style.fieldStyle}
                  disabled={countriesList === null}
                  isCountryList={true}
                  component={SelectInput}
                  options={countriesList}
                />
                <View

{...getTestId('View.ed7d0dda-9291-4468-b6e7-7c4a053e74bd')}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 20,
                  }}>
                  <Field

{...getTestId('Field.7c784777-01ac-4dce-afc0-75e64c186b5f')}
                    name={'dateOfBirth'}
                    component={DatePicker}
                    label={t('moneyGram.dateOfBirth')}
                    placeholder={'DD / MM / YYYY'}
                    style={{flex: 1, marginRight: 5}}
                    validate={validateFields}
                    maxAllowed={new Date(moment())}
                  />
                  <View
{...getTestId('View.e087214e-0b66-4511-9ffc-686c34f20942')}
 style={{marginTop: 20, marginLeft: 5}}>
                    <Icon

{...getTestId('Icon.8490e917-491f-4f69-a7fa-379d9bf030f0')}
                      fill={AppStylesV2.secondary_yellow}
                      name={'Calender'}
                      width={20}
                      height={20}
                      style={{marginTop: 8}}
                    />
                  </View>
                </View>
                <Button
                  label={t('general.submit')}
                  action={handleSubmit}
                  style={{marginTop: 20}}
                  disabled={isSubmitting}
                />
              </FormBody>
            );
          }}
        </Form>
      )}
    </View>
  );
};
