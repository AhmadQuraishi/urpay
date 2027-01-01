// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useCallback, useMemo, useRef } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Field } from 'formik';
import moment from 'moment';

import { Form } from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/ButtonV2';
import { MultiStepFlowContext } from '../../components/MultiStepFlow/multiStepFlow';
import { MgResolveContextType } from './index';

import { Util } from 'urpay/utils';

import style from '../sendMoney.beneficiaries.create/style';
import { AppHeader } from '../../components/AppHeaderV2';
import PageContainer from '../../components/PageContainer';
import InputField from '../../components/InputFieldsV2/textInput';
import { SelectInput } from '../../components/InputFieldsV2/SelectInput';
import { DatePicker } from '../../components/InputFieldsV2/datePicker';
import TextV2 from '../../components/TextV2';
import { SetToast } from 'src/redux/redux.actions';
import { useDispatch } from 'react-redux';
import { useTheme } from 'src/Theme/useTheme';
import languageUtil from 'src/util/languageUtil';
import { useReceiverLabels } from 'src/container/Transactions.mgResolve/utils';

type Props = {};

export const MgResolveReceiverForm = (props: Props): * => {
  const { AppStylesV2 } = useTheme();
  const multiStepContext: MgResolveContextType =
    React.useContext(MultiStepFlowContext);
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const initialValues = useMemo(
    () => ({
      firstName: multiStepContext?.beneficiaryDetails?.firstName || '',
      fatherName:
        multiStepContext?.beneficiaryDetails?.fatherName ||
        multiStepContext.dataToSend?.receiverFatherName ||
        '',
      grandFatherName:
        multiStepContext?.beneficiaryDetails?.grandFatherName ||
        multiStepContext.dataToSend?.receiverGrandFatherName ||
        '',
      lastName:
        multiStepContext?.beneficiaryDetails?.lastName ||
        multiStepContext.dataToSend?.receiverLastName ||
        '',

      mobile:
        multiStepContext?.beneficiaryDetails?.mobile ||
        multiStepContext.dataToSend?.receiverMobile ||
        '',
      occupation:
        multiStepContext?.beneficiaryDetails?.moneyGram?.occupation ||
        multiStepContext.dataToSend?.receiverOccupation ||
        '',
      citizenship:
        multiStepContext?.beneficiaryDetails?.citizenship ||
        multiStepContext.dataToSend?.receiverCitizenship ||
        '',
      countryOfBirth:
        multiStepContext?.beneficiaryDetails?.countryOfBirth ||
        multiStepContext.dataToSend?.receiverCountryOfBirth ||
        '',
      cityOfBirth:
        multiStepContext?.beneficiaryDetails?.city ||
        multiStepContext.dataToSend?.receiverCityOfBirth ||
        '',
      purposeOfTransaction:
        !multiStepContext.isWU &&
        multiStepContext?.beneficiaryDetails?.moneyGram?.purposeOfTransaction
          ? Object.values(
              multiStepContext?.beneficiaryDetails?.moneyGram
                ?.purposeOfTransaction
            )[0]
          : '',
      address:
        multiStepContext?.beneficiaryDetails?.address ||
        multiStepContext.dataToSend?.receiverAddress ||
        '',
      dateOfBirth: multiStepContext?.beneficiaryDetails?.dob
        ? moment(multiStepContext?.beneficiaryDetails?.dob)?.toDate()
        : multiStepContext.dataToSend?.receiverDateOfBirth
        ? moment(multiStepContext.dataToSend?.receiverDateOfBirth)?.toDate()
        : '',
      relationship: multiStepContext?.beneficiaryDetails?.relationship,
    }),
    [multiStepContext?.beneficiaryDetails]
  );
  const onSubmit = (values, { validateForm }) => {
    return new Promise((resolve) => {
      validateForm().then((errors) => {
        if (errors && Object.keys(errors).length > 0) {
          return resolve();
        }

        const dobValue = moment(values.dateOfBirth);
        if (
          values.dateOfBirth &&
          dobValue.isValid() &&
          !dobValue.isBefore(moment().subtract(15, 'years'))
        ) {
          dispatch(SetToast(t('IntTransfer.Under15.ErrorMsg1'), 'danger'));
          return resolve();
        }
        let dataToSend = {
          receiverAddress: values.address,
          receiverCitizenship: values.citizenship,
          receiverCityOfBirth: values.cityOfBirth,
          receiverCountryOfBirth: values.countryOfBirth,
          receiverDateOfBirth: moment(values.dateOfBirth.toString())
            .locale('en')
            .format('YYYY-MM-DD'),
          receiverFatherName: values.fatherName,
          receiverGrandFatherName: values.grandFatherName,
          receiverFirstName: multiStepContext.dataToSend.receiverFirstName
            ? multiStepContext.dataToSend.receiverFirstName
            : values.firstName,
          receiverLastName: multiStepContext.dataToSend.receiverLastName
            ? multiStepContext.dataToSend.receiverLastName
            : values.lastName,
          receiverMobile: values.mobile,
          receiverOccupation: values.occupation,
          purposeOfTransaction: values.purposeOfTransaction,
          senderReceiverRelationship: multiStepContext.dataToSend
            .senderReceiverRelationship
            ? multiStepContext.dataToSend.senderReceiverRelationship
            : values.relationship,
        };
        multiStepContext.setReceiverInfo(dataToSend);
        return resolve();
      });
    });
  };

  const occupationList = useMemo(
    () =>
      multiStepContext.isWU
        ? Util.Functions.getStrapiList('003')?.map((v) => ({
            value: v.val5,
            label: languageUtil.translate({
              en: v.name_en,
              ar: v.name_ar,
            }),
          }))
        : undefined,
    [multiStepContext.isWU]
  );
  const lastDOBSelected = useRef();
  const validateFields = useCallback(
    (name, value) => {
      let error;
      if (!value) {
        error = t('beneficiaries.messages.22');
      }
      if (name === 'dateOfBirth' && !!value) {
        const isUnder15 = !moment(value).isBefore(
          moment().subtract(15, 'years')
        );
        if (isUnder15) {
          if (lastDOBSelected.current !== value) {
            dispatch(SetToast(t('IntTransfer.Under15.ErrorMsg1'), 'danger'));
          }
          error = t('IntTransfer.Under15.ErrorMsg1');
        }
        lastDOBSelected.current = value;
      }
      return error;
    },
    [dispatch, t]
  );

  const validateStaticFields = (
    validationType:
      | 'mandatory'
      | 'email'
      | 'mobile'
      | 'english'
      | 'english-20'
      | 'address'
      | 'english-30',
    value
  ) => {
    let error = '';
    switch (validationType) {
      case 'address':
        if (!value) {
          error = t('general.pleaseEnter');
        }
        break;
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
        if (
          multiStepContext?.beneficiaryDetails?.beneficiary?.countryCode ===
          'IDN'
        ) {
          const reg = new RegExp('^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        } else if (!value) {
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

  const [
    receiverFirstName,
    receiverLastName,
    receiverFatherName,
    receiverGrandFatherName,
    receiverDOBLabel,
    receiverCitizenshipLabel,
    receiverCOBLabel,
    receiverCityOBLabel,
    receiverOccupationLabel,
  ] = useReceiverLabels(multiStepContext.isWU, multiStepContext.isTransFast);

  return (
    <SafeAreaView
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <Form
        {...getTestId('Form.8d407d6d-fa27-4d6f-84fd-eeae88c88a51')}
        enableReinitialize={false}
        validateOnMount={true}
        initialValues={initialValues}
        onSubmit={onSubmit}
      >
        {({ handleSubmit, isValid }) => {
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
                    {t('IntTransfer.BenfDeta2.Section')}
                  </TextV2>
                  {!multiStepContext.dataToSend.receiverFirstName && (
                    <Field
                      name={'firstName'}
                      label={receiverFirstName}
                      keyboardType={'default'}
                      component={InputField}
                      placeholder={t('beneficiaries.pleaseEnter')}
                      validate={validateStaticFields.bind(this, 'english-30')}
                      inputContainerStyle={style.fieldStyle}
                    />
                  )}
                  <Field
                    name={'fatherName'}
                    label={receiverFatherName}
                    keyboardType={'default'}
                    component={InputField}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    validate={validateStaticFields.bind(this, 'english-30')}
                    inputContainerStyle={style.fieldStyle}
                  />
                  <Field
                    name={'grandFatherName'}
                    label={receiverGrandFatherName}
                    keyboardType={'default'}
                    component={InputField}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    validate={validateStaticFields.bind(this, 'english-30')}
                    inputContainerStyle={style.fieldStyle}
                  />
                  {!multiStepContext.dataToSend.receiverLastName && (
                    <Field
                      name={'lastName'}
                      label={receiverLastName}
                      keyboardType={'default'}
                      component={InputField}
                      placeholder={t('beneficiaries.pleaseEnter')}
                      validate={validateStaticFields.bind(this, 'english-30')}
                      inputContainerStyle={style.fieldStyle}
                    />
                  )}
                  {!multiStepContext.isWU && (
                    <Field
                      name={'mobile'}
                      component={InputField}
                      placeholder={t('beneficiaries.pleaseEnter')}
                      keyboardType={'phone-pad'}
                      label={t('general.mobile')}
                      validate={validateStaticFields.bind(this, 'mobile')}
                      inputContainerStyle={style.fieldStyle}
                    />
                  )}

                  <Field
                    name={'occupation'}
                    validate={validateFields.bind(this, 'occupation')}
                    label={receiverOccupationLabel}
                    header={t('moneyGram.Occupation')}
                    placeholder={t('general.pleaseSelect')}
                    style={style.fieldStyle}
                    disabled={multiStepContext.countriesList === null}
                    component={SelectInput}
                    options={occupationList || Util.Constants.OCCUPATIONS}
                  />
                  <Field
                    name={'citizenship'}
                    validate={validateFields.bind(this, 'citizenship')}
                    label={receiverCitizenshipLabel}
                    header={t('moneyGram.citizenship')}
                    placeholder={t('general.pleaseSelect')}
                    type={'searchable'}
                    style={style.fieldStyle}
                    // disabled={multiStepContext.countriesList === null}
                    isCountryList={true}
                    component={SelectInput}
                    options={Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE}
                  />
                  <Field
                    name={'countryOfBirth'}
                    validate={validateFields.bind(this, 'countryOfBirth')}
                    label={receiverCOBLabel}
                    header={t('moneyGram.countryOfBirth')}
                    placeholder={t('general.pleaseSelect')}
                    type={'searchable'}
                    style={style.fieldStyle}
                    // disabled={multiStepContext.countriesList === null}
                    isCountryList={true}
                    component={SelectInput}
                    options={Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE}
                  />
                  <Field
                    name={'cityOfBirth'}
                    label={receiverCityOBLabel}
                    header={t('moneyGram.cityOfBirth')}
                    keyboardType={'default'}
                    component={InputField}
                    placeholder={t('beneficiaries.pleaseEnter')}
                    validate={validateStaticFields.bind(this, 'english')}
                    inputContainerStyle={style.fieldStyle}
                  />
                  {multiStepContext.isWU && (
                    <>
                      <Field
                        name={'address'}
                        label={t('WesterenUnion.Revaddress')}
                        header={t('beneficiaries.address')}
                        keyboardType={'default'}
                        component={InputField}
                        placeholder={t('beneficiaries.pleaseEnter')}
                        validate={validateStaticFields.bind(this, 'address')}
                        inputContainerStyle={style.fieldStyle}
                      />
                    </>
                  )}
                  <Field
                    name={'purposeOfTransaction'}
                    validate={validateFields.bind(this, 'purposeOfTransaction')}
                    label={t('moneyGram.PurposeOfTrans')}
                    header={t('moneyGram.PurposeOfTrans')}
                    placeholder={t('general.pleaseSelect')}
                    style={style.fieldStyle}
                    disabled={multiStepContext.countriesList === null}
                    isCountryList={true}
                    component={SelectInput}
                    options={
                      multiStepContext.isWU
                        ? Util.Constants.WESTERN_UNION_PURPOSE_OF_TRANSFER
                        : Util.Constants.MONEY_GRAM_PURPOSE_OF_TRANSFER
                    }
                  />
                  {!multiStepContext.dataToSend.senderReceiverRelationship && (
                    <Field
                      name={'relationship'}
                      label={t('beneficiaries.relationsShip')}
                      header={t('beneficiaries.relationsShip')}
                      component={SelectInput}
                      placeholder={t('general.pleaseSelect')}
                      options={Util.Constants.MONEYGRAM_RELATIONSHIP}
                      validate={validateStaticFields.bind(this, 'mandatory')}
                      style={style.fieldStyle}
                    />
                  )}

                  <Field
                    name={'dateOfBirth'}
                    component={DatePicker}
                    label={receiverDOBLabel}
                    placeholder={'DD-MM-YYYY'}
                    style={style.fieldStyle}
                    validate={validateFields.bind(this, 'dateOfBirth')}
                    maxAllowed={new Date(moment())}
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
                  label={t('Submit.Button')}
                  containerStyle={{ width: '100%' }}
                  action={handleSubmit}
                  disabled={!isValid}
                />
              </View>
            </>
          );
        }}
      </Form>
    </SafeAreaView>
  );
};
