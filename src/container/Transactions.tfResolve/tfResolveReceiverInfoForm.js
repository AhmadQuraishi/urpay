// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useCallback, useRef } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Field } from 'formik';
import moment from 'moment';
import { Form } from '../../components/Form';
import FormBody from '../../components/FormBody';
import { Util } from 'urpay/utils';
import style from '../sendMoney.beneficiaries.create/style';
import { AppHeader } from '../../components/AppHeaderV2';
import PageContainer from '../../components/PageContainer';
import InputField from '../../components/InputFieldsV2/textInput';
import { SelectInput } from '../../components/InputFieldsV2/SelectInput';
import TextV2 from '../../components/TextV2';
import { MultiStepFlowContext } from '../../components';
import { SetToast } from 'src/redux/redux.actions';
import { useDispatch } from 'react-redux';
import Button from 'src/components/ButtonV2';
import { useTheme } from 'src/Theme/useTheme';
import { DatePicker } from 'src/components/InputFieldsV2/datePicker';
import {
  checkIndonesiaCondition,
  VALIDATE_FULL_NAME,
  VALIDATE_FULL_NAME_INDONESIA,
} from 'src/container/transfer/utils';

export const TFResolveReceiverForm = (props) => {
  const { AppStylesV2 } = useTheme();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const onSubmit = async (values, { validateForm }) => {
    try {
      const errors = await validateForm();
      if (errors && Object.keys(errors).length > 0) {
        return false;
      }

      const dobValue = moment(values.dateOfBirth);
      if (
        values.dateOfBirth &&
        dobValue.isValid() &&
        !dobValue.isBefore(moment().subtract(15, 'years'))
      ) {
        dispatch(SetToast(t('IntTransfer.Under15.ErrorMsg1'), 'danger'));
        return false;
      }

      let dataToSend = {
        receiver: {
          fullName: values.fullName,
          cityOfBirth: values.cityOfBirth,
          countryOfBirth: values.countryOfBirth,
          dateOfBirth: moment(values.dateOfBirth.toString())
            .locale('en')
            .format('YYYY-MM-DD'),
          nationality: values.nationality,
        },
      };

      await multiStepContext.resolveTransaction(dataToSend);
      return true;
    } catch (error) {
      return false;
    }
  };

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

  const validateStaticFields = (validationType, value) => {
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
        break;
      case 'fullName':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const reg = new RegExp(
            checkIndonesiaCondition(
              multiStepContext.transactionDetails?.beneficiaryDetails
                ?.beneficiary?.countryCode,
              multiStepContext.transactionDetails?.beneficiaryDetails
                ?.beneficiary?.deliveryOption
            )
              ? VALIDATE_FULL_NAME_INDONESIA
              : VALIDATE_FULL_NAME
          );
          if (reg.test(value) === false) {
            error = t('errorCodes.E470030');
          }
        }
    }
    return error;
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.8d407d6d-fa27-4d6f-84fd-eeae88c88a60')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <Form
        {...getTestId('Form.8d407d6d-fa27-4d6f-84fd-eeae88c88a51')}
        enableReinitialize={false}
        validateOnMount={true}
        initialValues={{
          fullName: '',
          fatherName: '',
          grandFatherName: '',
          lastName: '',
          mobile: '',
          occupation: '',
          citizenship: '',
          countryOfBirth: '',
          cityOfBirth: '',
          purposeOfTransaction: '',
          dateOfBirth: '',
        }}
        onSubmit={onSubmit}
      >
        {({ handleSubmit, isSubmitting, isValid, setFieldValue }) => {
          return (
            <>
              <AppHeader disableSafeArea 
                {...getTestId('AppHeader.8d407d6d-fa27-4d6f-84fd-eeae88c88a61')}
                bgColor={AppStylesV2.background_default}
                statusBarStyle={'dark-content'}
                headerText={t('LocalTransfer.BeneficiaryDet.Header')}
                rightIcon={[
                  {
                    icon: 'Cancel',
                    action: multiStepContext.close,
                  },
                ]}
              />
              <PageContainer
                {...getTestId(
                  'PageContainer.8d407d6d-fa27-4d6f-84fd-eeae88c88a62'
                )}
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
                  {...getTestId(
                    'FormBody.8d407d6d-fa27-4d6f-84fd-eeae88c88a63'
                  )}
                  handleKeyboard={true}
                  withBottomPadding={true}
                  backgroundColor={AppStylesV2.background_default}
                >
                  <TextV2
                    {...getTestId(
                      'TextV2.8d407d6d-fa27-4d6f-84fd-eeae88c88a63'
                    )}
                    size={24}
                    weight={'regular'}
                    align={'left'}
                    style={{
                      marginTop: 20,
                      marginBottom: 16,
                    }}
                  >
                    {t('LocalTransfer.BeneficiaryDet.Section')}
                  </TextV2>
                  <Field
                    {...getTestId('Field.8d407d6d-fa27-4d6f-84fd-eeae88c88a64')}
                    name={'fullName'}
                    label={t('IntTransfer.BenfDet.Label1')}
                    maxLength={50}
                    keyboardType={'default'}
                    component={InputField}
                    placeholder={t('IntTransfer.BenfDet.Label1')}
                    // validate={validateStaticFields.bind(this, 'english-30')}
                    style={style.fieldStyle}
                    validate={validateStaticFields.bind(this, 'fullName')}
                  />
                  <Field
                    {...getTestId('Field.8d407d6d-fa27-4d6f-84fd-eeae88c88a65')}
                    name={'nationality'}
                    validate={validateFields.bind(this, 'nationality')}
                    label={t('IntTransfer.SenderDets.Label13')}
                    header={t('IntTransfer.SenderDets.Label13')}
                    placeholder={t('IntTransfer.SenderDets.Label13')}
                    type={'searchable'}
                    style={style.fieldStyle}
                    // disabled={multiStepContext.countriesList === null}
                    isCountryList={true}
                    component={SelectInput}
                    options={Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE}
                  />
                  <Field
                    {...getTestId('Field.8d407d6d-fa27-4d6f-84fd-eeae88c88a66')}
                    name={'countryOfBirth'}
                    validate={validateFields.bind(this, 'countryOfBirth')}
                    label={t('IntTransfer.SenderDets.Label7')}
                    header={t('IntTransfer.SenderDets.Label7')}
                    placeholder={t('IntTransfer.SenderDets.Label7')}
                    type={'searchable'}
                    style={style.fieldStyle}
                    // disabled={multiStepContext.countriesList === null}
                    isCountryList={true}
                    component={SelectInput}
                    options={Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE}
                  />
                  <Field
                    {...getTestId('Field.8d407d6d-fa27-4d6f-84fd-eeae88c88a67')}
                    name={'cityOfBirth'}
                    label={t('IntTransfer.SenderDets.Label8')}
                    header={t('IntTransfer.SenderDets.Label8')}
                    keyboardType={'default'}
                    component={InputField}
                    placeholder={t('IntTransfer.SenderDets.Label8')}
                    validate={validateStaticFields.bind(this, 'english')}
                    style={style.fieldStyle}
                  />

                  <Field
                    {...getTestId('Field.093f1d59-13e8-421b-8f8f-9d23d045ad8b')}
                    name={'dateOfBirth'}
                    placeholder={t('IntTransfer.SenderDets.Label12')}
                    label={t('IntTransfer.SenderDets.Label12')}
                    // style={style.fieldStyle}
                    component={DatePicker}
                    maxAllowed={new Date(moment().subtract(15, 'y'))}
                    minAllowed={new Date(moment().subtract(100, 'y'))}
                    validate={validateFields.bind(this, 'dateOfBirth')}
                    // onChange={(e) => setFieldValue('dateOfBirth', e)}
                    // onBlur={mandatoryValidation}
                    // validationMessage={mandatoryValidation}
                  />

                  {/* <Field
                    name={'dateOfBirth'}
                    component={DatePicker}
                    label={t('IntTransfer.SenderDets.Label12')}
                    placeholder={'DD-MM-YYYY'}
                    style={style.fieldStyle}
                    validate={validateFields}
                    maxAllowed={new Date(moment())}
                  /> */}
                </FormBody>
              </PageContainer>
              <View
                {...getTestId('View.8d407d6d-fa27-4d6f-84fd-eeae88c88a68')}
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
                  {...getTestId('Button.8d407d6d-fa27-4d6f-84fd-eeae88c88a69')}
                  label={t('Submit.Button')}
                  containerStyle={{ width: '100%' }}
                  action={handleSubmit}
                  loading={isSubmitting}
                  disabled={isSubmitting || !isValid}
                />
              </View>
            </>
          );
        }}
      </Form>
    </SafeAreaView>
  );
};
