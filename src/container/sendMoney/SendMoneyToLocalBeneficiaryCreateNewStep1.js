// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Field} from 'formik';
import _ from 'lodash';

import {Loader} from '../../components/Loader';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import styles from './sendMoney.style';
import {SelectInput} from '../../components/inputFields/SelectInput';
import Button from '../../components/ButtonV2';
import InputField from '../../components/inputFields/TextInputField';
import {useNavigation} from '@react-navigation/core';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SendMoneyToLocalBeneficiaryCreateNewNewContextType} from './sendMoneyToLocalBeneficiaryCreateNew';
import Text from '../../components/Text';
import CardsTitle from '../../components/CardsTitle/CardsTitle';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export type LocalStaticFields = {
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
  accountNumber?: string,
  BANKNAME?: string,
  _other: string,
};

type Props = {};
export const SendMoneyToLocalBeneficiaryCreateNewStep1 = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const multiStepContext: SendMoneyToLocalBeneficiaryCreateNewNewContextType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const [loading, setLoading] = React.useState(false);
  const [showEnterAmt, setShowEnterAmt] = React.useState(false);
  const [banksList, setBanksList] = React.useState(null);
  const [banks, setBanks] = React.useState(null);
  const beneficiaryDetails = React.useRef<{iban: string, fullName: string}>(
    null
  );
  const [bankElm, setBankElm] = React.useState(null);

  const [initialValues, setInitialValues] = React.useState({
    bankCode: '',
    iban: '',
    fullName: '',
    nickname: '',
    relationship: '',
    isSaved: 'false',
    other: '',
  });
  React.useEffect(() => {
    getBanksList();
  }, []);

  const getBanksList = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.General.getBanksList();
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        setLoading(false);
        return;
      }

      const list = response.body.map((x) => {
        const label = i18n.language === 'ar' ? x.nameAr : x.nameEn;
        const value = x.id;
        const bankCode = x.code;
        const IBANprefix = x.IBANprefix;
        return {label, value, bankCode, IBANprefix};
      });

      setLoading(false);
      setBanksList(list);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'warning'));
    }
  };

  const validateFields = (value) => {
    let error;
    if (!value) {
      error = 'Please enter';
    }
    return error;
  };
  const validateOther = (value) => {
    if (!value) {
      return t('general.messages.1');
    }
  };
  const onChange = (value) => {
    let bankDetails;
    if (banksList !== null) {
      if (value.length > 20) {
        bankDetails = banksList.find((elm) => {
          if (value.substring(4, 6) === elm?.IBANprefix) {
            setBankElm(elm);
            return elm;
          }
        });
        setBankElm(bankDetails);
        // banksList.find((elm) => {
        //   if (value.substring(5, 7) === elm.IBANprefix) {
        //     setBankElm(bankDetails);
        //   }
        // });
      }
    }
  };
  const onSubmit = (
    values: {
      iban: string,
      fullName: string,
      relationship: string,
      other: string,
      bankCode: string,
      bankName?: string,
      nickname: string,
      isSaved: 'true' | 'false',
      withSend: 'true' | 'false',
    },
    actions
  ) => {
    return new Promise(async (resolve, reject) => {
      try {
        actions.setSubmitting(true);

        //Save beneficiary
        const response = await API.API_Calls.Beneficiaries.validateBeneficiary({
          accountHolderName: values.fullName,
          //this could be wrong!!!
          bankId: bankElm?.value,
          iban: values.iban?.toUpperCase(),
          nickName: values.nickname,
          relationship: values.relationship,
          type: API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
        });
        resolve();
        if (response.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'warning')
          );
          return;
        }
        //start transfer process
        if (values.withSend === 'true') {
          //send to specific beneficiary without save.
          //this is not used after we changed the flow based on user story
          multiStepContext.setFormValues({
            dataToSend: {
              iban: values.iban?.toUpperCase(),
              bankId: bankElm?.value,
              accountHolderName: values.fullName,
              relationship: values.relationship,
              otherRelationship: values.other,
              targetAdhocBeneficiaryBankCode: bankElm?.bankCode,
            },
          });
          setShowEnterAmt(true);
          multiStepContext.setActiveStep(1);
          actions.setSubmitting(false);
          resolve();
        } else {
          actions.setSubmitting(false);
          resolve();
          const relationShip = _.find(Util.Constants.RELATION_SHIP_LIST, {
            value: values.relationship,
          });
          multiStepContext.setFormValues({
            dataToSend: {
              nickName: values.nickname,
              iban: values.iban?.toUpperCase(),
              bankId: bankElm?.value,
              accountHolderName: values.fullName,
              relationship: values.relationship,
              otherRelationship: values.other,
              bankName: bankElm?.label,
              bankCode: bankElm?.bankCode,
              type: API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL,
            },
            details: [
              {label: t('beneficiaries.nickname'), value: values.nickname},
              {
                label: 'line',
                value: '',
              },

              {
                label: t('beneficiaries.iban'),
                value: values.iban?.toUpperCase(),
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('beneficiaries.fullName'),
                value: values.fullName,
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('beneficiaries.bankName'),
                value: bankElm?.label,
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('beneficiaries.relationsShip'),
                value:
                  values.relationship === '005'
                    ? values.other
                    : _.find(Util.Constants.RELATION_SHIP_LIST, {
                        value: values.relationship,
                      }).label,
              },
            ],
          });
          multiStepContext.setActiveStep(1);
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        resolve();
        actions.setSubmitting(false);
        console.error(e);
      }
    });
  };

  return (
    <>
      <CardsTitle
        {...getTestId('CardsTitle.0368a5d2-f3c4-4a09-abdd-5edecb75753c')}
        title={t('beneficiaries.createBeneficiary')}
        message={t('beneficiaries.createLocalBeneficiary')}
      />
      <Form
        {...getTestId('Form.1b42f6cf-8d64-4154-9076-c6241aaff531')}
        enableReinitialize={false}
        initialValues={initialValues}
        validateSchema={Util.FormValidations.walletToBank}
        onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, values, setFieldValue, isValid}) => {
          function withSend() {
            setFieldValue('withSend', 'true');
            handleSubmit();
          }

          function saveOnly() {
            setFieldValue('withSend', 'false');
            handleSubmit();
          }

          return (
            <FormBody
              {...getTestId('FormBody.a5f8d3d2-d358-404b-ad34-0c54c03a4859')}
              handleKeyboard={true}
              backgroundColor={'transparent'}>
              {/*<Field*/}
              {/*  name={'bankCode'}*/}
              {/*  type={'searchable'}*/}
              {/*  keyboardType={'numeric'}*/}
              {/*  style={style.fieldStyle}*/}
              {/*  disabled={banksList === null}*/}
              {/*  label={t('beneficiaries.bankCode')}*/}
              {/*  component={SelectInput}*/}
              {/*  options={banksList}*/}
              {/*/>*/}
              <Field
                {...getTestId('Field.cf2a8add-aaba-4ef6-a0e4-c45b2c38e934')}
                name={'iban'}
                placeholder={'SAXX XXXX XXXX XXXX XXXX XXXX'}
                type={'default'}
                keyboardType={'default'}
                style={style.fieldStyle}
                label={t('beneficiaries.iban')}
                component={InputField}
                validate={onChange}
              />
              {bankElm !== null && bankElm !== undefined ? (
                <View
                  {...getTestId('View.7528be92-cf92-4218-931d-77d778902599')}
                  style={[style.fieldStyle, {paddingTop: 15}]}>
                  <Text
                    {...getTestId('Text.6728921c-e26e-4415-be3a-8ea598c4f516')}
                    size={5}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    style={{marginBottom: 10}}>
                    {t('beneficiaries.bankCode')}
                  </Text>

                  <Text
                    {...getTestId('Text.20c19bae-14b4-42bc-946a-2a7e1088c319')}
                    size={4}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}>
                    {bankElm.label}
                  </Text>
                </View>
              ) : null}
              <Field
                {...getTestId('Field.39289a97-85ab-44a1-84f8-c7ed8b96f38b')}
                name={'fullName'}
                placeholder={t('beneficiaries.messages.1')}
                type={'text'}
                keyboardType={'default'}
                // validate={validateFields}
                maxLength={50}
                label={t('beneficiaries.fullName')}
                style={style.fieldStyle}
                component={InputField}
              />
              <Field
                {...getTestId('Field.a0262d38-9dae-48c3-b168-78c954d7c245')}
                name={'relationship'}
                placeholder={t('beneficiaries.messages.2')}
                options={Util.Constants.RELATION_SHIP_LIST}
                label={t('beneficiaries.relationship')}
                style={style.fieldStyle}
                component={SelectInput}
              />
              {values.relationship === '005' && (
                <Field
                  {...getTestId('Field.1575a413-2062-4092-b890-68a8a4985d01')}
                  name={'other'}
                  placeholder={t('beneficiaries.messages.5')}
                  type={'text'}
                  keyboardType={'default'}
                  label={t('beneficiaries.other')}
                  style={style.fieldStyle}
                  component={InputField}
                  maxLength={50}
                />
              )}
              {/*<View*/}
              {/*  style={[*/}
              {/*    {*/}
              {/*      flexDirection: 'row',*/}
              {/*      alignItems: 'center',*/}
              {/*      justifyContent: 'space-between',*/}
              {/*    },*/}
              {/*    style.fieldStyle,*/}
              {/*  ]}>*/}
              {/*<Text size={4}>{t('beneficiaries.messages.18')}</Text>*/}
              {/*<Field*/}
              {/*  name={'isSaved'}*/}
              {/*  placeholder={t('beneficiaries.messages.1')}*/}
              {/*  type={'text'}*/}
              {/*  keyboardType={'default'}*/}
              {/*  label={'Save this recipient'}*/}
              {/*  component={Switcher}*/}
              {/*/>*/}
              {/*</View>*/}

              <Field
                {...getTestId('Field.2edbca05-fe37-4479-8608-36bcb107fed2')}
                name={'nickname'}
                placeholder={t('beneficiaries.nickname')}
                type={'text'}
                keyboardType={'default'}
                maxLength={15}
                label={t('beneficiaries.nickname')}
                style={style.fieldStyle}
                component={InputField}
              />

              {values.isSaved === 'true' ? (
                <>
                  {/*<Button label={t('beneficiaries.saveAndSend')} action={withSend}*/}
                  {/*        loading={isSubmitting && values.withSend === 'true'} shape={'round'}*/}
                  {/*        type={'primary'}*/}
                  {/*        style={{width: '100%', marginTop: 30}}*/}
                  {/*        disabled={isSubmitting}/>*/}
                  <Button
                    label={t('beneficiaries.save')}
                    action={saveOnly}
                    loading={isSubmitting && values.withSend === 'false'}
                    shape={'round'}
                    type={'primary'}
                    style={{width: '100%', marginTop: 10}}
                    disabled={isSubmitting}
                  />
                </>
              ) : (
                <Button
                  label={t('beneficiaries.next')}
                  action={handleSubmit}
                  loading={isSubmitting}
                  shape={'round'}
                  type={'primary'}
                  style={{width: '100%', marginTop: 30}}
                  disabled={isSubmitting || !isValid}
                />
              )}
            </FormBody>
          );
        }}
      </Form>
      <Loader
        {...getTestId('Loader.beca38fb-11f1-42d8-8afd-bb884c97f094')}
        visible={loading}
      />
    </>
  );
};
