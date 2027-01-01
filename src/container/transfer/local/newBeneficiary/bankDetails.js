import getTestId from 'urpay/utils/getTestId';
import React, { useContext } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { AppHeader } from '../../../../components/AppHeaderV2';
import Text from '../../../../components/TextV2';
import { MultiStepFlowContext } from '../../../../components/MultiStepFlow/multiStepFlow';
import InputField from '../../../../components/InputFieldsV2/textInput';
import Button from '../../../../components/ButtonV2';
import { Form } from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'urpay/utils';
import { Field } from 'formik';
import { useTheme } from 'src/Theme/useTheme';
import {
  isValidLocalBeneficiaryFullName,
  LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH,
} from '../util';

const BankDetails = (props) => {
  const { AppStylesV2 } = useTheme();
  const multiStepContext = useContext(MultiStepFlowContext);
  const navigation = useNavigation();
  const { t, i18n } = useTranslation();
  const [banksList, setBanksList] = React.useState([]);
  const dispatch = useDispatch();
  const { accountHolderName, nickName, iban, bankName, bankId } =
    multiStepContext.state?.selectedContact;

  React.useEffect(() => {
    getBanksList().then();
  }, []);

  const getBanksList = async () => {
    try {
      const response = await API.API_Calls.General.getBanksList();
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        return;
      }
      const list = response.body.map((x) => {
        const label = i18n.language === 'ar' ? x.nameAr : x.nameEn;
        const value = x.id;
        const bankCode = x.code;
        const IBANprefix = x.IBANprefix;
        return { label, value, bankCode, IBANprefix };
      });
      // banksList.current = list;
      setBanksList(list);
    } catch (e) {
      console.error('getBanksList', e);
    }
  };

  const nextStep = () => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        activeStep: prev.activeStep + 1,
        selectedContact: {
          ...prev.selectedContact,
        },
      };
    });
  };

  const prevStep = () => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        activeStep: 1,
      };
    });
  };

  const fullNameValidation = (value) => {
    if (!value || !String(value).trim()) {
      return t('errorCodes.E470031');
    }
    if (value.length > LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH) {
      return t('beneficiaries.messages.maxLengthValidation', {
        max: LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH,
        value: LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH,
      });
    }
    if (!isValidLocalBeneficiaryFullName(value)) {
      return t('errorCodes.E470031');
    }

    return '';
  };
  const mandatoryValidation = (value) => {
    const inputVal = Util.Functions.removeSpacesfromString(value);
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        selectedContact: {
          ...prev.selectedContact,
          iban: inputVal,
        },
      };
    });
    if (banksList.length > 0 && inputVal.length > 20) {
      const bankDetails = banksList.find(
        (elm) => inputVal.substring(4, 6) === elm?.IBANprefix
      );
      multiStepContext.setState((prev) => {
        return {
          ...prev,
          selectedContact: {
            ...prev.selectedContact,
            bankName: bankDetails?.label,
            bankId: bankDetails?.value,
            bank: {bankCode: bankDetails?.bankCode},
          },
        };
      });
    } else {
      multiStepContext.setState((prev) => {
        return {
          ...prev,
          selectedContact: {
            ...prev.selectedContact,
            bankName: null,
            bankId: null,
          },
        };
      });
    }
    if (!Util.Functions.VerifyLocalIBAN(inputVal)) {
      return t('errorCodes.E470057');
    }
  };

  const fullNameChangeHandler = (value) => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        selectedContact: {
          ...prev.selectedContact,
          accountHolderName: value,
        },
      };
    });
  };

  const nickNameChangeHandler = (value) => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        selectedContact: {
          ...prev.selectedContact,
          nickName: value,
        },
      };
    });
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.858a4b1a-dfbc-4ced-87ab-bd20996d9093')}
      style={{
        flex: 0,
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <AppHeader disableSafeArea 
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('LocalTransfer.NewBeneficiary.Header')}
        leftIcon={{
          icon: 'ArrowLeft',
          action: multiStepContext.state.isNewBeneficiary
            ? navigation.goBack
            : prevStep,
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <Form
        {...getTestId('Form.d2e4f80b-1438-457b-8a2d-921a1ddfd29c')}
        enableReinitialize={true}
        onSubmit={nextStep}
        // Commenting the validation since we don't have nickname and relationship in this component
        initialValues={{
          iban: iban || '',
          bankName: bankName || '',
          accountHolderName: accountHolderName || '',
          nickName: nickName || '',
        }}
      >
        {({ handleSubmit }) => {
          return (
            <FormBody
              {...getTestId('FormBody.87d950ad-b7b0-4b9a-925d-87f834ac3da3')}
              withScroll={false}
              handleKeyboard={false}
              backgroundColor={'transparent'}
              containerStyle={{
                marginTop: 38,
                height: '100%',
                backgroundColor: AppStylesV2.background_default,
                flex: 1,
              }}
            >
              <View
                {...getTestId('View.435a3bb7-1032-4a7a-9138-0540153fc65b')}
                style={{ flex: 1 }}
              >
                <Text
                  {...getTestId('Text.2070fd9f-c5c1-4b41-b52d-e2ace67378bd')}
                  size="24"
                  color={AppStylesV2.content_heading}
                  weight={'regular'}
                >
                  {t('LocalTransfer.NewBeneficiary1.Section')}
                </Text>
                <View
                  {...getTestId('View.5dec3eac-0979-4598-b71e-6b0a00e7a9e5')}
                >
                  <Field
                    {...getTestId('Field.24d0ad54-c4e4-464e-8af3-1cff5402e037')}
                    name={'iban'}
                    keyboardType={'default'}
                    component={InputField}
                    style={{ marginTop: 26 }}
                    value={iban}
                    label={t('LocalTransfer.NewBeneficiary.Label1')}
                    validate={mandatoryValidation}
                  />
                  <Field
                    {...getTestId('Field.7575a76f-d970-457b-aa66-9d325601db6a')}
                    name={'bankName'}
                    keyboardType={'default'}
                    component={InputField}
                    style={{ marginTop: 16 }}
                    disabled={true}
                    value={bankName}
                    placeholder={t('LocalTransfer.NewBeneficiary.Label2')}
                    label={t('LocalTransfer.NewBeneficiary.Label2')}
                  />
                  {/* beneficiary details */}
                  <Field
                    {...getTestId('Field.24d0ad54-c4e4-464e-8af3-1cff5402e037')}
                    name={'accountHolderName'}
                    keyboardType={'default'}
                    component={InputField}
                    style={{ marginTop: 16 }}
                    value={accountHolderName}
                    label={t('LocalTransfer.NewBeneficiary.Label4')}
                    onChange={fullNameChangeHandler}
                    validate={fullNameValidation}
                    maxLength={LOCAL_BENEFICIARY_FULL_NAME_MAX_LENGTH}
                  />
                  <Field
                    {...getTestId('Field.24d0ad54-c4e4-464e-8af3-1cff5402e037')}
                    name={'nickName'}
                    keyboardType={'default'}
                    component={InputField}
                    style={{ marginTop: 16 }}
                    value={nickName}
                    label={t('LocalTransfer.NewBeneficiary.Label5')}
                    onChange={nickNameChangeHandler}
                  />
                </View>
              </View>
              <View
                {...getTestId('View.f25c048d-4a63-4bac-8e65-d2227d07b7fd')}
                style={{
                  width: '100%',
                  backgroundColor: AppStylesV2.background_default,
                }}
              >
                <Button
                  label={t('General.Next')}
                  disabled={!bankName || !bankId || !accountHolderName}
                  action={handleSubmit}
                  containerStyle={{ width: '100%', marginVertical: 10 }}
                />
              </View>
            </FormBody>
          );
        }}
      </Form>
    </SafeAreaView>
  );
};

export default BankDetails;
