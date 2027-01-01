// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Loader} from '../../../../components/Loader';
import Button from '../../../../components/ButtonV2';
import {Field, useFormikContext} from 'formik';
import {Form} from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import {Keyboard, ScrollView, View} from 'react-native';
import {AppHeader} from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import API from '../../../../api';
import {SetToast} from '../../../../redux/redux.actions/setToast';
import {useNavigation} from '@react-navigation/native';
import styles from '../../style';
import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import Text from '../../../../components/TextV2';
import InputField from '../../../../components/InputFieldsV2/textInput';
import {PageSpace} from 'urpay/components';
import _ from 'lodash';
import {Util} from 'src/util';
import i18n from 'src/i18next/i18n';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import InputFieldWithCountryCode from 'src/container/transfer/international/component/InputFieldWithCountryCode';

type Props = {
  route: {
    params: {
      beneficiaryId: string,
      beneficiaryDetails: {},
      firstTime?: boolean,
      onSuccess: () => {},
    },
  },
};

export const FillBeneficiaryDetailsTransFast = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(false);
  const [requiredFields, setRequiredFields] = React.useState([]);
  let beneficiaryDetails = props.route?.params?.beneficiaryDetails;
  const [optionsLists, setOptionsLists] = React.useState({
    banksList: [],
    bankBranches: [],
    cities: [],
    payerList: [],
  });

  React.useEffect(() => {
    if (
      beneficiaryDetails?.deliveryOption ===
      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT
    ) {
      getBanks().then();
    } else if (
      beneficiaryDetails?.deliveryOption ===
      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
    ) {
      getFields().then();
    } else if (
      beneficiaryDetails?.deliveryOption ===
      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER
    ) {
      getPayerIds().then();
    }
  }, []);

  const getPayerIds = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Transfast.getTransFastPayerIds({
        countryisocode: beneficiaryDetails.countryCode,
        sourcecurrencyisocode: 'SAR',
        paymentmodeid: 'G',
        receivecurrencyisocode: beneficiaryDetails.receiverCurrency,
      });

      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      const payerList = response.body?.MasterPayerResults?.reduce((p, c) => {
        return p.concat(c.PayerDetailsResults || []);
      }, []);
      setOptionsLists({...optionsLists, payerList});
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const getFields = async (bankId, payerId) => {
    setLoading(true);
    setTimeout(async () => {
      try {
        const payerObj = payerId
          ? optionsLists.payerList.find((v) => v.BranchId === payerId)
          : undefined;
        const response =
          await API.API_Calls.Transfast.getTransFastRequiredFields({
            receiverCountryIsoCode: beneficiaryDetails.countryCode,
            receiverCurrencyIsoCode: beneficiaryDetails.receiverCurrency,
            deliveryOption: beneficiaryDetails.deliveryOption,
            receiverBankId: bankId,
            payerId: payerObj?.PayerId,
          });
        if (response.withError === true) {
          setLoading(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        setRequiredFields(response.body);
        setLoading(false);
        if (
          !_.isEmpty(response.body) &&
          response.body?.some?.((e) => e.fieldName === 'city')
        ) {
          await getCities(bankId);
        }
      } catch (e) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }, 2000);
  };

  const getBanks = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Transfast.getTransFastBanks({
        countryisocode: beneficiaryDetails.countryCode,
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      let banksList = response.body.Banks.map((x) => ({
        label: x.Name,
        value: x.Id,
        ...x,
      }));
      setOptionsLists({...optionsLists, banksList: banksList});
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const getCities = async (BankId) => {
    setLoading(true);

    try {
      const response = await API.API_Calls.Transfast.getTransFastCities({
        BankId: BankId,
        CountryIsoCode: beneficiaryDetails.countryCode,
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        let citiesList = response.body.Cities.map((x) => ({
          ...x,
          label: x.Name,
          value: x.Id,
        }));
        setOptionsLists({
          ...optionsLists,
          cities: citiesList,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
    }
    setLoading(false);
  };
  const getBankBranches = async (CityId, BankId) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Transfast.getTransFastBranches({
        CityId: CityId,
        BankId: BankId,
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        let bankBranchesList = response.body.map((branch) => ({
          ...branch,
          label: branch.BankBranchName,
          value: branch.BankBranchID,
        }));
        setOptionsLists({
          ...optionsLists,
          bankBranches: bankBranchesList,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      setLoading(false);
    }
    setLoading(false);
  };

  const close = () => {
    navigation.goBack();
  };
  const onSuccess = (beneficiaryId) => {
    props.route?.params?.onSuccess?.(beneficiaryId, true);
    close();
  };

  const onSubmit = (values) => {
    let bank = optionsLists.banksList.find(
      (bank) => bank.value === values.bankId
    );
    let city = optionsLists.cities.find((city) => city.value === values.city);
    let branch = optionsLists.bankBranches.find(
      (branch) => branch.value === values.branchId
    );
    const payerItem = optionsLists.payerList.find(
      (v) => values.payerId === v.BranchId
    );
    const {fullName, nickName, payerId, mobile, ...dynamicFormValues} = values;
    Keyboard.dismiss();
    return new Promise(async (resolve, reject) => {
      try {
        if (beneficiaryDetails.beneficiaryId) {
          const countryCode =
            Util.Constants.COUNTRY_CODES[beneficiaryDetails.countryCode];
          const mobileNumberFixed = mobile
            ? `${countryCode ? countryCode : ''}${mobile?.replace(/^0+/, '')}`
            : undefined;

          const response =
            await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
              accountHolderName: beneficiaryDetails.accountHolderName,
              beneficiaryId: beneficiaryDetails.beneficiaryId,
              nickName: beneficiaryDetails.nickName,
              relationship: beneficiaryDetails.relationship,
              mobile: mobileNumberFixed,
              moneyTransferOperators: {
                transfast: {
                  ...dynamicFormValues,
                  PayerId: payerItem?.PayerId,
                  PayingBranchId: payerItem?.BranchId,
                  PayingBranchName: payerItem?.BranchName,
                  bankName: bank?.Name,
                  cityName: city?.Name,
                  branchName: branch?.BankBranchName,
                },
              },
            });
          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            reject();
          } else {
            onSuccess(response.body.beneficiaryId, true);
            dispatch(
              SetToast(
                props.route?.params?.firstTime
                  ? t('beneficiaries.messages.feesUpdatedForMTO', {
                      mto: t('beneficiaries.Transfast'),
                    })
                  : t('beneficiaries.messages.36'),
                'success'
              )
            );
            resolve();
          }
        } else {
          onSuccess(
            {
              transfast: {
                ...dynamicFormValues,
              },
            },
            true
          );
          resolve();
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
        reject();
      }
    });
  };

  const prevStep = () => {
    navigation.goBack();
  };

  const validateStaticFields = (field, value) => {
    let error = '';
    if (field.isLov && field.mandatory === true && !value)
      error = t('beneficiaries.pleaseSelect');
    else if (field.isLov === false) {
      if (field.mandatory === true && !value) {
        error = t('beneficiaries.pleaseEnter');
      }
      const reg = new RegExp(field.validation);
      if (reg.test(value) === false) {
        error = t('beneficiaries.messages.35');
      }
      if (
        value &&
        (value.length > field.maxLength || value.length < field.minLength)
      ) {
        error = t('beneficiaries.messages.35');
      }
    }
    return error;
  };

  const getFieldsLOV = (field) => {
    let lov = [];
    switch (field['fieldName']) {
      case 'citizenship':
        lov = field['allowableValues'].map((x) => ({
          ...x,
          label: i18n.language === 'ar' ? x.nameAr : x.nameEn,
          value: x.code,
        }));
        return lov;
      case 'identity.idType':
        lov = field['allowableValues'].map((x) => ({
          ...x,
          label: i18n.language === 'ar' ? x.nameAr : x.nameEn,
          value: x.code,
        }));
        return lov;
      case 'city':
        return optionsLists.cities;
        break;
      case 'branchId':
        return optionsLists.bankBranches;
        break;
    }
  };

  const validateDynamicFields = (validation, value) => {
    let error = '';
    let reg = new RegExp(validation.fieldValidation);
    if (!value || value === '') {
      error = t('general.messages.1');
      return error;
    }
    if (value.length < validation.minLength || reg.test(value) === false) {
      if (validation.mobile) {
        error = t('IntTransfer.EnterM.ErrorHint2');
      } else {
        error = t('general.messages.validValue');
      }

      return error;
    }
    return error;
  };

  return (
    <View
      {...getTestId('View.b26aca62-8c70-4c4c-9903-09c1c04ccfec')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_negative,
      }}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('TransFast.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.e8478f9b-0ec5-4478-adb1-f75dd7e63a81')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        style={{paddingVertical: 15}}>
        <Form
          {...getTestId('Form.ad388443-d5b3-4b2a-bef2-2a346140ce18')}
          enableReinitialize={false}
          initialValues={{
            fullName: '',
            nickName: '',
          }}
          onSubmit={onSubmit}
          style={{marginHorizontal: AppStylesV2.page_padding}}>
          {({handleSubmit, isSubmitting, values, isValid}) => {
            return (
              <FormBody
                {...getTestId('FormBody.6b9ed30d-b337-4cc0-9cab-ce3fbd4754ce')}
                withScroll={true}
                handleKeyboard={true}
                backgroundColor={'transparent'}
                withBottomPadding={false}
                containerStyle={{
                  height: '100%',
                  justifyContent: 'space-between',
                }}>
                <FormCalculation
                  {...getTestId(
                    'FormCalculation.4a44396d-97d0-48c8-8076-7f7bbf0e4e10'
                  )}
                  beneficiaryDetails={beneficiaryDetails}
                  getFields={getFields}
                  getCities={getCities}
                  getBranches={getBankBranches}
                />
                <Text
                  {...getTestId('Text.1be9f3b5-54be-4f44-8dc8-20ea8a6007d2')}
                  size={24}
                  weight={500}
                  align={'left'}
                  style={{
                    marginTop: 32,
                  }}>
                  {t('IntTransfer.TransFast.Section')}
                </Text>
                <Text
                  {...getTestId('Text.529ecaaf-dace-4a4e-937b-c81ac6e2807c')}
                  size={14}
                  weight={500}
                  align={'left'}
                  color={AppStylesV2.content_paragraph}>
                  {t('IntTransfer.TransFast.Description')}
                </Text>
                <ScrollView
                  {...getTestId(
                    'ScrollView.4bbf998a-52d8-45de-ab46-f7d0eadf5614'
                  )}>
                  {optionsLists.banksList.length >= 1 && (
                    <Field
                      {...getTestId(
                        'Field.6fc6b759-3378-4b3e-b792-601f4c95893e'
                      )}
                      name={'bankId'}
                      validate={validateStaticFields.bind(this, {
                        mandatory: true,
                        isLOV: true,
                      })}
                      label={t('beneficiaries.bank')}
                      placeholder={t('beneficiaries.pleaseSelect')}
                      type={'searchable'}
                      style={style.fieldStyle}
                      disabled={optionsLists?.banksList?.length === 0}
                      component={SelectInput}
                      options={optionsLists.banksList || []}
                    />
                  )}
                  {optionsLists.payerList.length > 0 && (
                    <Field
                      name={'payerId'}
                      validate={validateStaticFields.bind(this, {
                        mandatory: true,
                        isLOV: true,
                      })}
                      label={t('IntTransfer.Det.Label6')}
                      placeholder={t('beneficiaries.pleaseSelect')}
                      type={'native'}
                      style={style.fieldStyle}
                      // disabled={optionsLists.payerList === []}
                      component={SelectInput}
                      options={
                        optionsLists.payerList?.map((v) => ({
                          label: v.BranchName,
                          value: v.BranchId,
                        })) || []
                      }
                    />
                  )}
                  {beneficiaryDetails?.deliveryOption ===
                    Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                      .CASH_PICKUP &&
                    beneficiaryDetails?.countryCode === 'LBN' && (
                      <Field
                        {...getTestId(
                          'Field.fe73552a-19ee-4569-bc33-6c091ec110d3'
                        )}
                        name={'mobile'}
                        validate={validateDynamicFields.bind(this, {
                          type: 'mandatory',
                          fieldValidation: '^[1-9]\\d{6,7}$',
                          isLOV: false,
                        })}
                        label={t('IntTransfer.TransfastNum.Placeholder')}
                        placeholder={t('IntTransfer.TransfastNum.Placeholder')}
                        type={'number'}
                        style={style.fieldStyle}
                        keyboardType={'phone-pad'}
                        maxLength={8}
                        component={InputField}
                      />
                    )}
                  {requiredFields?.map((x, index) => {
                    if (x['fieldDataType'] === 'LIST') {
                      return (
                        <Field
                          {...getTestId(
                            'Field.443e0dac-cccd-4a3a-a8a5-60e9d550ff7c'
                          )}
                          key={`${x['fieldName']}_${index}`}
                          name={x['fieldName']}
                          validate={validateDynamicFields.bind(this, {
                            type: 'mandatory',
                            isLOV: true,
                          })}
                          type={'searchable'}
                          label={
                            i18n.language === 'ar'
                              ? x['fieldDescriptionAr']
                              : x['fieldDescriptionEn']
                          }
                          placeholder={t('general.pleaseSelect')}
                          style={style.fieldStyle}
                          keyboardType={'default'}
                          component={SelectInput}
                          options={getFieldsLOV(x)}
                        />
                      );
                    } else if (x['fieldName'] === 'mobile') {
                      return (
                        <Field
                          {...getTestId(
                            'Field.d8fabaa8-f49a-4b02-a34c-533894b03635'
                          )}
                          key={`${x['fieldName']}_${index}`}
                          name={x['fieldName']}
                          validate={validateDynamicFields.bind(this, {
                            type: 'mandatory',
                            minLength: Number(x['minLength']),
                            fieldValidation: x['fieldValidation'],
                            isLOV: false,
                            mobile: true,
                          })}
                          label={
                            i18n.language === 'ar'
                              ? x['fieldDescriptionAr']
                              : x['fieldDescriptionEn']
                          }
                          placeholder={t('beneficiaries.pleaseEnter')}
                          style={style.fieldStyle}
                          countryCode={
                            Util.Constants.COUNTRY_CODES[
                              beneficiaryDetails.countryCode
                            ]
                          }
                          component={
                            ['EGY'].includes(beneficiaryDetails.countryCode)
                              ? InputFieldWithCountryCode
                              : InputField
                          }
                          maxLength={x['maxLength']}
                        />
                      );
                    } else {
                      return (
                        <Field
                          {...getTestId(
                            'Field.85f3b735-a653-4ac8-9a57-9c258d7af0a2'
                          )}
                          key={`${x['fieldName']}_${index}`}
                          name={x['fieldName']}
                          validate={validateDynamicFields.bind(this, {
                            type: 'mandatory',
                            minLength: Number(x['minLength']),
                            fieldValidation: x['fieldValidation'],
                            isLOV: false,
                          })}
                          label={
                            i18n.language === 'ar'
                              ? x['fieldDescriptionAr']
                              : x['fieldDescriptionEn']
                          }
                          placeholder={t('beneficiaries.pleaseEnter')}
                          style={style.fieldStyle}
                          component={InputField}
                          maxLength={x['maxLength']}
                        />
                      );
                    }
                  })}
                  <PageSpace
                    {...getTestId(
                      'PageSpace.27b3d89b-86c1-4b6e-813f-d9700fb6fd60'
                    )}
                  />
                  <PageSpace
                    {...getTestId(
                      'PageSpace.74d79f4c-c568-4761-b6be-7a234f59ff35'
                    )}
                  />
                </ScrollView>
                <View
                  {...getTestId('View.a0c5a2bd-fcf4-460a-94c5-202d0b371f2e')}
                  style={{paddingBottom: 20}}>
                  <Button
                    label={t('General.Next')}
                    action={handleSubmit}
                    loading={isSubmitting}
                    disabled={
                      isSubmitting ||
                      loading ||
                      !isValid ||
                      (optionsLists.banksList.length >= 1 && !values.bankId) ||
                      requiredFields?.some((x) => !values[x['fieldName']]) ||
                      (optionsLists.payerList.length > 0 && !values.payerId)
                    }
                  />
                </View>
              </FormBody>
            );
          }}
        </Form>
      </PageContainer>
      <Loader
        {...getTestId('Loader.541ad990-a1f4-478e-9935-cba741ffe7c8')}
        visible={loading}
      />
    </View>
  );
};

const FormCalculation = (props) => {
  const currentSelectedBank = React.useRef(null);
  const currentSelectedCity = React.useRef(null);
  const currentSelectedPayerId = React.useRef(null);
  const context = useFormikContext();

  React.useEffect(() => {
    if (
      context.values.bankId &&
      context.values.bankId !== currentSelectedBank.current
    ) {
      currentSelectedBank.current = context.values.bankId;
      if (currentSelectedBank.current !== '') {
        props.getFields(context.values.bankId);
      }
    }
  }, [context.values.bankId]);

  React.useEffect(() => {
    if (
      context.values.payerId &&
      context.values.payerId !== currentSelectedPayerId.current
    ) {
      currentSelectedPayerId.current = context.values.payerId;
      if (currentSelectedPayerId.current !== '') {
        props.getFields(undefined, context.values.payerId);
      }
    }
  }, [context.values.payerId]);

  React.useEffect(() => {
    if (
      context.values.city &&
      context.values.city !== currentSelectedCity.current &&
      props.beneficiaryDetails.deliveryOption ===
        Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT
    ) {
      currentSelectedCity.current = context.values.city;
      if (currentSelectedCity.current !== '') {
        props.getBranches(context.values.city, context.values.bankId);
      }
    }
  }, [context.values.city]);

  return null;
};
