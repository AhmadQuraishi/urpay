// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import API from '../../../../api';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../../../redux/redux.actions/setToast';
import {Form} from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import styles from '../../style';
import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import {Field, useFormikContext} from 'formik';
import {useTranslation} from 'react-i18next';
import InputField from '../../../../components/InputFieldsV2/textInput';
import Text from '../../../../components/Text';
import Switcher from '../../../../components/InputFieldsV2/Switcher';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';
import {useNavigation} from '@react-navigation/core';
import PageContainer from '../../../../components/PageContainer';
import {DatePicker} from '../../../../components/InputFieldsV2/datePicker';
import {AppHeader} from '../../../../components/AppHeaderV2';
import i18n from 'src/i18next/i18n';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {Util} from 'src/util';

type Props = {
  route: {
    params: {
      beneficiaryDetails: string,
      refreshBeneficiaries: () => {},
    },
  },
};
export const UpdatesMGFields = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [loading, setLoading] = React.useState(false);
  const [dynamicFields, setDynamicFields] = React.useState(null);
  const [isCityNameRequired, setIsCityNameRequired] = React.useState(false);
  const [bankDetailsLists, setBankDetailsLists] = React.useState({
    banksList: null,
    citiesList: null,
    branchesList: null,
  });
  const [bankDetails, setBankDetails] = React.useState({
    selectedBank: null,
    selectedCity: null,
    selectedBranch: null,
  });
  const navigation = useNavigation();

  React.useEffect(() => {
    let fieldsRequireUpdate =
      props?.route?.params?.beneficiaryDetails?.updatesNeeded?.split(',');

    setIsCityNameRequired(fieldsRequireUpdate?.includes?.('city'));
    if (
      fieldsRequireUpdate?.includes?.('RECEIVERBANKIDENTIFIER') &&
      props.route?.params?.beneficiaryDetails?.countryCode === 'BGD'
    ) {
      getBanksList().then(getDynamicFields);
    } else {
      getDynamicFields().then();
    }
  }, []);

  const onSelectBank = async (value) => {
    let bank = await _.find(bankDetailsLists.banksList, {
      value: value,
    });
    setBankDetails({
      selectedBank: bank,
      selectedCity: null,
      selectedBranch: null,
    });
    getCitiesList(bank).then();
  };

  const onSelectCity = (value) => {
    let city = _.find(bankDetailsLists.citiesList, {
      value: value,
    });
    setBankDetails({...bankDetails, selectedCity: city});
    getBranchesList(value).then();
  };

  const onSelectBranch = (value) => {
    let branch = _.find(bankDetailsLists.branchesList, {
      value: value,
    });
    setBankDetails({...bankDetails, selectedBranch: branch});
  };

  const getBanksList = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getInternationalBanks({
        countryISOCode: props.route.params.beneficiaryDetails?.countryCode,
        mtoType: 'MoneyGram',
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      let banksLabelValue = response.body.banks.map((bank) => ({
        label:
          i18n.language === 'ar'
            ? bank.bankNameAr || bank.bankNameEn
            : bank.bankNameEn,
        value: bank?.bankId,
        ...bank,
      }));
      setBankDetailsLists({
        banksList: banksLabelValue,
        citiesList: null,
        branchesList: null,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const getCitiesList = async (selectedBank) => {
    try {
      const response =
        await API.API_Calls.Beneficiaries.getInternationalBankDistricts({
          bankId: selectedBank?.bankId,
          mtoType: 'MoneyGram',
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      let citiesLabelValue = response.body.bankDistricts.map((city) => ({
        label:
          i18n.language === 'ar'
            ? city.districtArabicName || city.districtEnglishName
            : city.districtEnglishName,
        value: city.districtCode,
        ...city,
      }));
      setBankDetailsLists({
        ...bankDetailsLists,
        citiesList: citiesLabelValue,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getBranchesList = async (districtCode) => {
    try {
      const response =
        await API.API_Calls.Beneficiaries.getInternationalBankBranches({
          bankId: bankDetails.selectedBank?.bankId,
          districtCode: districtCode,
          mtoType: 'MoneyGram',
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      let branchesLabelValue = response.body.bankBranches.map((branch) => ({
        label:
          i18n.language === 'ar'
            ? branch.branchArabicName || branch.branchEnglishName
            : branch.branchEnglishName,
        value: branch.branchCode,
        ...branch,
      }));
      setBankDetailsLists({
        ...bankDetailsLists,
        branchesList: branchesLabelValue,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const close = () => {
    navigation.goBack();
  };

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
      setLoading(true);
      const response =
        await API.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields({
          deliveryOption: props.route.params.beneficiaryDetails?.deliveryOption,
          receiveCountry: props.route.params.beneficiaryDetails?.countryCode,
          receiveCurrency:
            props.route.params.beneficiaryDetails?.receiverCurrency,
          receiveAgentID:
            props.route.params.beneficiaryDetails?.moneyGram?.agentId,
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        close();
        return;
      }
      const requiredResponseField = _.filter(response?.body, {
        visibility: API.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED,
      });
      if (requiredResponseField?.length === 0) {
        setLoading(false);
        close();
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
                    ['BANKNAME', 'RECEIVERPURPOSEOFFUNDSMTSS'].indexOf(
                      field.xmlTag
                    ) > -1
                      ? `${val.value}-${val.label}`
                      : val.value,
                }))
              : null,
        };
      });
      const ls = _.filter(listToSet, {mandatory: true});
      const updateFieldsNames =
        props.route.params.beneficiaryDetails.updatesNeeded.split(',');
      let updateFieldsList = [];
      for (let x = 0; x < ls.length; x++) {
        if (
          updateFieldsNames.indexOf(ls[x].name) > -1 ||
          ['BANKNAME', 'accountNumber'].includes(ls[x].name)
        ) {
          updateFieldsList.push(ls[x]);
        }
      }
      setDynamicFields(updateFieldsList);
      //extract dynamic fields label to use them in confirmation page
      const dynamicFieldsLabels = {};
      for (let x = 0; x < ls.length; x++) {
        dynamicFieldsLabels[ls[x].name] = ls[x].label;
      }
      setLoading(false);
    } catch (e) {
      close();
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      setLoading(false);
    }
  };

  const validateDynamicField = (field, value) => {
    let error = '';
    const reg = new RegExp(field.validation);
    if (reg.test(value) === false) {
      error = t('beneficiaries.messages.35');
    }
    if (!value && field.mandatory === true) {
      if (field.isLov) error = t('beneficiaries.pleaseSelect');
      else error = t('beneficiaries.pleaseEnter');
    }
    if (
      !field.isLov &&
      value &&
      (value.toString().length > field.maxLength ||
        value.toString().length < field.minLength)
    ) {
      error = t('beneficiaries.messages.35');
    }
    return error;
  };

  const onSubmit = async ({cityName, ...values}) => {
    let keys = Object.keys(values);
    let keyValuePair = keys?.map((key) => {
      return {[`${key}`]: values[key]};
    });
    return new Promise(async (resolve, reject) => {
      try {
        const response =
          await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
            beneficiaryId: props.route.params.beneficiaryDetails?.beneficiaryId,
            city: Util.Constants.PAK_CITY_LIST.find((v) => v.value === cityName)
              ?.label,
            moneyTransferOperators: {
              moneyGram: {dynamicFields: {keyValuePair: keyValuePair}},
            },
          });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          reject();
        } else {
          dispatch(SetToast(`${t('beneficiaries.messages.36')}`, 'success'));

          close();
          props.route.params.onSuccess(response.body?.beneficiaryId);
          resolve();
        }
      } catch (e) {
        dispatch(
          SetToast(t('beneficiaries.messages.editBeneficiary'), 'danger')
        );
        reject();
      }
    });
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.bd42fa40-5ca9-42d1-bf6c-10f515c93fa3')}
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={{
        height: '100%',
      }}>
      {loading === true ? (
        <View
          {...getTestId('View.5e1b6267-446a-4ec2-a237-08e1a9274eaf')}
          style={{margin: 50}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.3ee0e4f7-cd45-464c-87a9-32a29cad672c'
            )}
          />
        </View>
      ) : (
        <>
          <AppHeader
            bgColor={AppStylesV2.background_default}
            statusBarStyle={'dark-content'}
            headerText={t('IntTransfer.BenfDet.Section')}
            rightIcon={[
              {
                icon: 'Cancel',
                fill: AppStylesV2.primary,
                action: navigation.goBack,
              },
            ]}
          />
          <View
            {...getTestId('View.33c6d6f0-9bcf-4ca2-be6a-a414a578dc32')}
            style={{marginVertical: 10, marginHorizontal: 16}}>
            <Text
              {...getTestId('Text.a536ded2-8b9b-44e4-abc7-d03d6fbdf7d0')}
              size={16}
              weight={'regular'}
              color={AppStylesV2.content_heading}>
              {t('IntTransfer.BenfDet.Section')}
            </Text>
          </View>
          <Form
            {...getTestId('Form.cccd923a-5c92-4bee-a758-7e90b26fdb5d')}
            enableReinitialize={false}
            initialValues={{
              accountNumber:
                props.route.params.beneficiaryDetails?.moneyGram?.dynamicFields?.find(
                  (v) => Object.keys(v)[0] === 'accountNumber'
                )?.accountNumber,
              BANKNAME:
                props.route.params.beneficiaryDetails?.moneyGram?.dynamicFields?.find(
                  (v) => Object.keys(v)[0] === 'BANKNAME'
                )?.BANKNAME,
            }}
            onSubmit={onSubmit}>
            {({handleSubmit, isSubmitting}) => {
              return (
                <FormBody
                  {...getTestId(
                    'FormBody.2984bec6-0062-4ba0-ad36-e69ce02e4952'
                  )}
                  handleKeyboard={true}
                  backgroundColor={'transparent'}
                  containerStyle={{
                    height: '93%',
                    justifyContent: 'space-between',
                  }}>
                  <FormCalculation
                    {...getTestId(
                      'FormCalculation.68277a54-d342-4782-9909-d9344fce7b67'
                    )}
                    branchesList={bankDetailsLists.branchesList}
                  />
                  <View
                    {...getTestId('View.333a650a-519a-47db-9db6-152dbf97b391')}>
                    {bankDetailsLists.banksList !== null && (
                      <>
                        <Field
                          {...getTestId(
                            'Field.9ee128fa-861c-45d3-98cf-827711e2b7e6'
                          )}
                          name={'bankId'}
                          component={SelectInput}
                          type={'searchable'}
                          label={t('IntTransfer.BenfDet.Label3')}
                          placholder={t('beneficiaries.select')}
                          validate={validateDynamicField.bind(this, {
                            mandatory: true,
                          })}
                          options={bankDetailsLists.banksList}
                          style={style.fieldStyle}
                          onValueChange={onSelectBank}
                        />
                        <Field
                          {...getTestId(
                            'Field.9112233a-7746-4f1f-9b58-add23ac08135'
                          )}
                          name={'districtCode'}
                          component={SelectInput}
                          type={'searchable'}
                          label={t('IntTransfer.BenfDet.Label4')}
                          placholder={t('IntTransfer.BenfDet.Label4')}
                          validate={validateDynamicField.bind(this, {
                            mandatory: true,
                          })}
                          options={bankDetailsLists.citiesList}
                          style={style.fieldStyle}
                          onValueChange={onSelectCity}
                          disabled={
                            bankDetailsLists.citiesList === null ||
                            bankDetails.selectedBank === null
                          }
                        />
                        <Field
                          {...getTestId(
                            'Field.61935613-5bd0-4de0-91dd-c82c51ee13dd'
                          )}
                          name={'branchId'}
                          component={SelectInput}
                          type={'searchable'}
                          label={t('IntTransfer.BenfDet.Label5')}
                          placholder={t('IntTransfer.BenfDet.Label5')}
                          validate={validateDynamicField.bind(this, {
                            mandatory: true,
                          })}
                          options={bankDetailsLists.branchesList}
                          style={style.fieldStyle}
                          onValueChange={onSelectBranch}
                          disabled={
                            bankDetailsLists.branchesList === null ||
                            bankDetails.selectedBank === null ||
                            bankDetails.selectedCity === null
                          }
                        />
                      </>
                    )}
                    {dynamicFields?.map((field) => {
                      const isDisabled =
                        ['BANKNAME', 'accountNumber'].includes(field.name) ||
                        (field.name === 'RECEIVERBANKIDENTIFIER' &&
                          props.route.params.beneficiaryDetails.countryCode ===
                            'BGD');
                      const isHidden = [''].includes(field.name);
                      if (field.isLov) {
                        return (
                          !isHidden && (
                            <Field
                              {...getTestId(
                                'Field.02da4a92-f1b0-4c4f-ade2-43ba5d94244a'
                              )}
                              name={`${field.name}`}
                              component={SelectInput}
                              type={'searchable'}
                              label={field.label}
                              placholder={t('beneficiaries.select')}
                              validate={validateDynamicField.bind(this, field)}
                              options={field.lov}
                              disabled={isDisabled}
                              style={style.fieldStyle}
                            />
                          )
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
                            field.fieldType ===
                              API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC
                          ) {
                            keyboardType = 'numeric';
                          } else {
                            keyboardType = 'default';
                          }
                          return (
                            !isHidden && (
                              <Field
                                {...getTestId(
                                  'Field.db92c119-9459-463f-8006-b0c024b0a0dc'
                                )}
                                name={`${field.name}`}
                                label={field.label}
                                keyboardType={keyboardType}
                                component={InputField}
                                placeholder={field.placeholder}
                                validate={validateDynamicField.bind(
                                  this,
                                  field
                                )}
                                style={style.fieldStyle}
                                disabled={isDisabled}
                              />
                            )
                          );
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN:
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN_STRING:
                          return (
                            !isHidden && (
                              <View
                                {...getTestId(
                                  'View.8a337810-918c-4865-b56a-41a4e2cf2e2c'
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
                                    'Text.a144a4b7-63a6-49f8-bba1-5dc507e542b3'
                                  )}
                                  size={5}>
                                  {field.label}
                                </Text>
                                <Field
                                  {...getTestId(
                                    'Field.92ae2d69-83bf-4395-9325-0812c5d59b17'
                                  )}
                                  name={`${field.name}`}
                                  disabled={isDisabled}
                                  component={Switcher}
                                />
                              </View>
                            )
                          );
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE:
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE_TIME:
                          return (
                            !isHidden && (
                              <Field
                                {...getTestId(
                                  'Field.aef0ce1e-1d15-41d1-8918-e32357b9e95d'
                                )}
                                name={`${field.name}`}
                                component={DatePicker}
                                label={field.label}
                                placeholder={'dd-mm-yyyy'}
                                style={style.fieldStyle}
                                disabled={isDisabled}
                              />
                            )
                          );
                        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.LOV:
                          return (
                            !isHidden && (
                              <Field
                                {...getTestId(
                                  'Field.49f1e8f0-d44d-42c2-9a10-9dea5fc822a8'
                                )}
                                name={`${field.name}`}
                                component={SelectInput}
                                label={field.label}
                                placholder={t('beneficiaries.select')}
                                options={
                                  field.enumeratedValues.enumeratedValueInfo
                                }
                                style={style.fieldType}
                                disabled={isDisabled}
                              />
                            )
                          );
                      }
                    })}
                    {isCityNameRequired && (
                      <>
                        <Field
                          {...getTestId(
                            'Field.05f4b5f9-8616-4644-93b4-238486b257bz'
                          )}
                          name={'cityName'}
                          component={SelectInput}
                          type={'searchable'}
                          label={t('IntTransfer.BenfDet.Label4')}
                          placholder={t('IntTransfer.BenfDet.Label4')}
                          validate={validateDynamicField.bind(this, {
                            mandatory: true,
                            isLov: true,
                          })}
                          options={Util.Constants.PAK_CITY_LIST}
                          style={style.fieldStyle}
                        />
                      </>
                    )}
                  </View>
                  <View
                    {...getTestId('View.f602da06-de1e-4c73-9abb-7db71bf14620')}
                    style={{flexDirection: 'row', alignSelf: 'flex-end'}}>
                    <Button
                      label={t('beneficiaries.save')}
                      action={handleSubmit}
                      loading={isSubmitting}
                      shape={'round'}
                      type={'primary'}
                      disabled={isSubmitting || loading}
                    />
                  </View>
                </FormBody>
              );
            }}
          </Form>
        </>
      )}
    </PageContainer>
  );
};

const FormCalculation = (props) => {
  const currentSelectedBank = React.useRef(null);
  const currentSelectedCity = React.useRef(null);
  const currentSelectedBranch = React.useRef(null);
  const context = useFormikContext();

  React.useEffect(() => {
    if (
      context.values.bankId &&
      context.values.bankId !== currentSelectedBank.current
    ) {
      currentSelectedBank.current = context.values.bankId;
      context.setFieldValue('districtCode', '', false);
      context.setFieldValue('branchId', '', false);
      if (
        currentSelectedCity.current !== '' &&
        currentSelectedBank.current !== ''
      ) {
        currentSelectedBank.current = context.values.districtCode;
        context.setFieldValue('branchId', '', false);
      }
    }
  }, [context.values.bankId]);

  React.useEffect(() => {
    let branch = _.find(props.branchesList, {
      value: context.values.branchId,
    });
    context.setFieldValue('RECEIVERBANKIDENTIFIER', branch?.routingCode, false);
  }, [context.values.branchId]);

  return null;
};
