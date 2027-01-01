// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Util } from 'urpay/utils';
import { Form } from '../../components/Form';
import FormBody from '../../components/FormBody';
import { Field } from 'formik';
import { useTranslation } from 'react-i18next';
import { MultiStepFlowContext } from 'urpay/components';
import { MgResolveContextType } from './index';
import style from '../sendMoney.beneficiaries.create/style';
import moment from 'moment';
import InputField from '../../components/InputFieldsV2/textInput';
import { SelectInput } from '../../components/InputFieldsV2/SelectInput';
import { DatePicker } from '../../components/InputFieldsV2/datePicker';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeaderV2';
import PageContainer from '../../components/PageContainer';
import TextV2 from '../../components/TextV2';
import { getUserDetails, getUserMobile } from 'src/redux/redux.selectors';
import Button from 'src/components/ButtonV2';
import { useTheme } from 'src/Theme/useTheme';
import {
  UNEMPLOYMENT_LABEL,
  UNEMPLOYMENT_LABEL_VAL5,
  useSenderLabels,
} from 'src/container/Transactions.mgResolve/utils';
import languageUtil from 'src/util/languageUtil';

type Props = {};

export const MgResolveSenderInfoForm = (props: Props): * => {
  const { AppStylesV2 } = useTheme();
  const multiStepContext: MgResolveContextType =
    React.useContext(MultiStepFlowContext);
  const { t } = useTranslation();
  const consumerDetails = useSelector(getUserDetails);
  const dispatch = useDispatch();

  const occupationList = useMemo(
    () =>
      Util.Functions.getStrapiList('003')?.map((v) => ({
        value: multiStepContext.isWU ? v.val5 + '' : v.name_en,
        label: languageUtil.translate({
          en: v.name_en,
          ar: v.name_ar,
        }),
      })),
    [multiStepContext.isWU]
  );

  const occupation = useMemo(() => {
    if (consumerDetails?.jobCategory) {
      const job = Util.Functions.getStrapiList('003')?.find(
        (v) => v.val5 === consumerDetails?.jobCategory
      );
      return multiStepContext.isWU ? job?.val5 : job?.name_en;
    } else {
      return multiStepContext.isWU
        ? UNEMPLOYMENT_LABEL_VAL5
        : UNEMPLOYMENT_LABEL;
    }
  }, [consumerDetails?.jobCategory, multiStepContext.isWU]);

  const initialValues = useMemo(
    () => ({
      dateOfBirth: moment(consumerDetails.dateOfBirth)
        .locale('en')
        .format('YYYY-MM-DD'),
      countryOfBirth: consumerDetails.nationality,
      cityOfBirth: '',
      fatherName: consumerDetails.nameEn.fatherName,
      grandFatherName: consumerDetails.nameEn.grandFatherName,
      lastName: consumerDetails.nameEn.familyName,
    }),
    [consumerDetails.countryOfBirth, consumerDetails.dateOfBirth]
  );
  const userMobile = useSelector(getUserMobile);

  const onSubmit = (values) => {
    return new Promise((resolve) => {
      let dataToSend = {
        senderCitizenship: consumerDetails.nationality,
        senderCityOfBirth: values.cityOfBirth,

        senderCountryOfBirth:
          values.countryOfBirth || consumerDetails.nationality,
        senderDateOfBirth: moment(consumerDetails.dateOfBirth)
          .locale('en')
          .format('YYYY-MM-DD'),
        senderFatherName:
          values.fatherName || consumerDetails.nameEn.fatherName,
        senderGrandFatherName:
          values.grandFatherName || consumerDetails.nameEn.grandFatherName,
        senderFirstName: consumerDetails.nameEn.firstName,
        senderLastName: values.lastName || consumerDetails.nameEn.familyName,
        senderMobile: userMobile,
        senderOccupation: occupation + '',
      };
      multiStepContext.setSenderInfo(dataToSend);
      return resolve();
    });
  };

  const shouldCountryOfBirthDisable = useMemo(
    () =>
      consumerDetails.nationality &&
      Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.find(
        (v) => v.value === consumerDetails.nationality
      ),
    [consumerDetails.nationality]
  );

  const validateStaticFields = (
    validationType:
      | 'mandatory'
      | 'email'
      | 'mobile'
      | 'english'
      | 'english-20'
      | 'english-30',
    value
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
            '^(\\S){1,40}(\\s(\\S){1}(\\S|\\s){0,38}(\\S){1}){1}$'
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
          const reg = new RegExp('^[a-zA-Z ]{0,50}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
    }
    return error;
  };

  const validateFields = React.useCallback(
    (name, value) => {
      let error;
      if (!value) {
        error = t('beneficiaries.messages.22');
      }

      return error;
    },
    [dispatch, t]
  );
  const [
    citizenLabel,
    cityOfBirthLabel,
    countryOfBirthLabel,
    dateOfBirthLabel,
    fatherNameLabel,
    grandFatherNameLabel,
    occupationLabel,
  ] = useSenderLabels(multiStepContext.isWU, multiStepContext.isTransFast);
  return (
    <SafeAreaView
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <Form
        {...getTestId('Form.c5e68086-c986-4afc-86da-80df26d0df49')}
        enableReinitialize={false}
        initialValues={initialValues}
        onSubmit={onSubmit}
      >
        {({ handleSubmit, isSubmitting, isValid }) => {
          return (
            <>
              <AppHeader disableSafeArea 
                bgColor={AppStylesV2.background_default}
                statusBarStyle={'dark-content'}
                headerText={t('IntTransfer.CompleteInfo.Header')}
                rightIcon={[
                  {
                    icon: 'Cancel',
                    action: multiStepContext.close,
                  },
                ]}
              />
              <PageContainer
                style={{
                  paddingBottom: Platform.select({
                    ios: 48,
                    android: 60,
                  }),
                }}
                bgColor={AppStylesV2.background_default}
                withBottomPadding={false}
              >
                <FormBody
                  handleKeyboard={true}
                  withBottomPadding={true}
                  backgroundColor={AppStylesV2.background_default}
                >
                  <TextV2
                    size={24}
                    weight={'regular'}
                    align={'left'}
                    style={{
                      marginTop: 20,
                      marginBottom: 16,
                    }}
                  >
                    {t('IntTransfer.BenfDeta.Section')}
                  </TextV2>
                  <InputField
                    label={t('moneyGram.firstName')}
                    keyboardType={'default'}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    inputContainerStyle={style.fieldStyle}
                    showErrorMsg={false}
                    disabled={true}
                    value={consumerDetails.nameEn.firstName}
                  />
                  <Field
                    name={'fatherName'}
                    label={fatherNameLabel}
                    keyboardType={'default'}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    inputContainerStyle={style.fieldStyle}
                    disabled={!!consumerDetails.nameEn.fatherName}
                    component={InputField}
                    validate={validateStaticFields.bind(this, 'english')}
                  />
                  <Field
                    name={'grandFatherName'}
                    label={grandFatherNameLabel}
                    keyboardType={'default'}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    inputContainerStyle={style.fieldStyle}
                    disabled={!!consumerDetails.nameEn.grandFatherName}
                    component={InputField}
                    validate={validateStaticFields.bind(this, 'english')}
                  />
                  <Field
                    name={'lastName'}
                    component={InputField}
                    validate={validateStaticFields.bind(this, 'english')}
                    label={t('moneyGram.lastName')}
                    keyboardType={'default'}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    inputContainerStyle={style.fieldStyle}
                    disabled={!!consumerDetails.nameEn.familyName}
                  />
                  <SelectInput
                    selectedValue={occupation}
                    initialValue={occupation}
                    label={occupationLabel}
                    header={occupationLabel}
                    placeholder={t('general.pleaseSelect')}
                    style={style.fieldStyle}
                    options={occupationList}
                    disabled={true}
                  />
                  <SelectInput
                    label={citizenLabel}
                    header={citizenLabel}
                    placeholder={t('general.pleaseSelect')}
                    type={'searchable'}
                    style={style.fieldStyle}
                    // disabled={multiStepContext.countriesList === null}
                    isCountryList={true}
                    options={Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE}
                    disabled={true}
                    initialValue={consumerDetails.nationality}
                    selectedValue={consumerDetails.nationality}
                  />
                  <Field
                    name={'countryOfBirth'}
                    validate={validateFields.bind(this, 'countryOfBirth')}
                    label={countryOfBirthLabel}
                    header={countryOfBirthLabel}
                    placeholder={t('general.pleaseSelect')}
                    type={'searchable'}
                    style={style.fieldStyle}
                    // disabled={multiStepContext.countriesList === null}
                    isCountryList={true}
                    component={SelectInput}
                    options={Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE}
                    disabled={!!shouldCountryOfBirthDisable}
                  />
                  <Field
                    name={'cityOfBirth'}
                    label={cityOfBirthLabel}
                    keyboardType={'default'}
                    component={InputField}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    validate={validateStaticFields.bind(this, 'english')}
                    inputContainerStyle={style.fieldStyle}
                    // showErrorMsg={false}
                  />

                  <Field
                    component={DatePicker}
                    name={'dateOfBirth'}
                    value={moment(consumerDetails.dateOfBirth).toDate()}
                    label={dateOfBirthLabel}
                    placeholder={'DD-MM-YYYY'}
                    style={style.fieldStyle}
                    maxAllowed={new Date(moment())}
                    disabled={true}
                  />
                </FormBody>
              </PageContainer>
              <View
                style={{
                  width: '100%',
                  alignItems: 'center',
                  flex: 0,
                  backgroundColor: 'transparent',
                  position: 'absolute',
                  bottom: Platform.select({
                    ios: 24,
                    android: 0,
                  }),
                  paddingHorizontal: 30,
                  paddingVertical: 10,
                }}
              >
                <Button
                  label={t('General.Next')}
                  containerStyle={{ width: '100%' }}
                  action={handleSubmit}
                  disabled={isSubmitting || !isValid}
                  loading={isSubmitting}
                />
              </View>
            </>
          );
        }}
      </Form>
    </SafeAreaView>
  );
};
