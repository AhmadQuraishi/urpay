import React, { useState } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { AppHeader } from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import Button from '../../../../components/ButtonV2';
import TextV2 from '../../../../components/TextV2';
import API from '../../../../api';
import { SetToast } from '../../../../redux/redux.actions/setToast';
import { useDispatch } from 'react-redux';
import { Form } from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import { Field } from 'formik';
import InputField from '../../../../components/InputFieldsV2/textInput';
import { PageSpace } from 'urpay/components';
import {
  checkIndonesiaCondition,
  VALIDATE_FULL_NAME,
  VALIDATE_FULL_NAME_INDONESIA,
} from 'src/container/transfer/utils';
import { useTheme } from 'src/Theme/useTheme';

const AmendTransFastTransaction = (props) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const amendTransaction = async (values) => {
    return new Promise(async (resolve, reject) => {
      try {
        let firstName = values.firstName;
        let secondName = values.middleName;
        let lastName = values.lastName;
        let grandFatherName;

        if (
          ['YEM', 'EGY'].indexOf(
            props.route.params.transactionDetails.country
          ) === -1
        ) {
          const names = values.fullName.split(' ');
          firstName = names[0];
          secondName = names.length > 2 ? names[1] : undefined;
          lastName =
            names.length > 2
              ? names[2]
              : names.length === 2
              ? names[1]
              : undefined;
          grandFatherName = names.length > 3 ? names[3] : undefined;
        }
        const response =
          await API.API_Calls.Transfast.amendTransFastTransaction({
            sourceWalletNumber: props.route.params.sourceWalletNumber,
            transactionReferenceNumber:
              props.route.params.transactionReferenceNumber,
            beneficiaryId: props.route.params.transactionDetails.beneficiaryId,
            receiverInfo: {
              FirstName: firstName,
              SecondName: secondName,
              LastName: lastName,
              SecondLastName: grandFatherName,
              // grandFatherName: values.secondLastName,
            },
          });
        if (response.withError === true) {
          reject();
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        dispatch(
          SetToast(t('IntTransfer.BeneficiaryDetails.SuccessMsg'), 'success')
        );
        props.route?.params?.onSuccess?.();
        navigation.goBack();
        resolve();
      } catch (e) {
        reject();
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
      resolve();
    });
  };

  const validateFullName = (value) => {
    let error;
    if (!value) {
      error = t('general.pleaseEnter');
    } else {
      const reg = new RegExp(
        checkIndonesiaCondition(
          props.route.params.transactionDetails.country,
          props.route.params.transactionDetails.deliveryOption
        )
          ? VALIDATE_FULL_NAME_INDONESIA
          : VALIDATE_FULL_NAME
      );
      if (reg.test(value) === false) {
        error = t('errorCodes.E470030');
      }
    }
    return error;
  };

  return (
    <>
      <SafeAreaView
        style={{
          height: '100%',
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('IntTransfer.BeneficiaryDetails.Header')}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.primary,
              action: navigation.goBack,
            },
          ]}
        />
        <PageContainer
          style={{
            paddingBottom: Platform.select({
              ios: 48,
              android: 60,
            }),
            height: '100%',
          }}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <TextV2
            size={24}
            weight={500}
            align={'left'}
            style={{
              marginTop: 32,
            }}
          >
            {t('IntTransfer.BeneficiaryDetails.Section')}
          </TextV2>
          <PageSpace />
          <Form
            initialValues={{
              firstName: props.route.params.transactionDetails.firstName,
              middleName: props.route.params.transactionDetails.secondName,
              lastName: props.route.params.transactionDetails.lastName,
              fullName: props.route.params.transactionDetails.fullName,
            }}
            onSubmit={amendTransaction}
          >
            {({ handleSubmit, isSubmitting, dirty, isValid }) => (
              <FormBody
                withPagePadding={false}
                withBottomPadding={false}
                handleKeyboard={true}
                backgroundColor={AppStylesV2.background_default}
                containerStyle={{ height: '100%' }}
              >
                <View style={{ height: '85%' }}>
                  {['YEM', 'EGY'].indexOf(
                    props.route.params.transactionDetails.country
                  ) > -1 && (
                    <>
                      <Field
                        name={'firstName'}
                        label={t('IntTransfer.BeneficiaryDetails.Label1')}
                        component={InputField}
                        style={{ marginVertical: 5 }}
                        maxLength={50}
                      />
                      <Field
                        name={'middleName'}
                        label={t('IntTransfer.BeneficiaryDetails.Label2')}
                        component={InputField}
                        style={{ marginVertical: 5 }}
                        maxLength={50}
                      />
                      <Field
                        name={'lastName'}
                        label={t('IntTransfer.BeneficiaryDetails.Label3')}
                        component={InputField}
                        style={{ marginVertical: 5 }}
                        maxLength={50}
                      />
                      {/* <Field
                        name={'secondLastName'}
                        label={t('IntTransfer.BeneficiaryDetails.Label4')}
                        component={InputField}
                        style={{marginVertical: 5}}
                        maxLength={50}
                      /> */}
                    </>
                  )}

                  {['YEM', 'EGY'].indexOf(
                    props.route.params.transactionDetails.country
                  ) === -1 && (
                    <Field
                      name={'fullName'}
                      label={t('beneficiaries.fullName')}
                      component={InputField}
                      style={{ marginVertical: 5 }}
                      validate={validateFullName}
                      maxLength={50}
                    />
                  )}
                </View>
                <View style={{}}>
                  <Button
                    label={t('general.update')}
                    action={handleSubmit}
                    shape={'round'}
                    type={'primary'}
                    loading={loading}
                    disabled={isSubmitting || !isValid || !dirty || loading}
                  />
                </View>
              </FormBody>
            )}
          </Form>
        </PageContainer>
      </SafeAreaView>
    </>
  );
};

export default AmendTransFastTransaction;
