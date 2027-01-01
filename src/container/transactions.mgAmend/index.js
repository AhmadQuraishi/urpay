import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {Field} from 'formik';

import PageContainer from '../../components/PageContainer';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/ButtonV2';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {AppHeader} from '../../components/AppHeaderV2';
import TextV2 from '../../components/TextV2';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import InputField from '../../components/InputFieldsV2/textInput';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      id: string,
      beneficiaryId: string,
      firstName: string,
      lastName: string,
      middleName?: string,
      fullName?: string,
    },
  },
};
export const Moneygram_Amend = (props: Props) => {

  const { AppStylesV2 } = useTheme()
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);
  const dispatch = useDispatch();

  const goBack = () => {
    props.navigation.goBack();
  };

  const onSubmit = (values) => {
    let firstName = values.firstName;
    let middleName = values.middleName;
    let fatherName = values.lastName;
    let grandFatherName;

    if (['YEM', 'EGY'].indexOf(props.route.params.country) === -1) {
      const names = values.fullName.split(/\s+/);
      firstName = names[0];
      middleName = names.length > 2 ? names[1] : undefined;
      fatherName = names.length > 2 ? names[2] : names.length === 2 ? names[1] : undefined;
      grandFatherName = names.length > 3 ? names[3] : undefined;
    }
    return new Promise(async (resolve, reject) => {
      try {
        const response = await API.API_Calls.MoneyGram.amendMoneygram({
          walletNum: userWallets[0].id,
          txnRef: props.route.params.id,
          beneficiaryId: props.route.params.beneficiaryId,
          firstName: firstName,
          middleName: middleName,
          lastName: fatherName,
          lastName2: grandFatherName,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          reject();
          return;
        }
        dispatch(
          SetToast(t('IntTransfer.BeneficiaryDetails.SuccessMsg'), 'success'),
        );
        if (props.route.params.onSuccess) {
          props.route.params.onSuccess();
        }
        goBack();
      } catch (e) {
        reject();
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    });
  };

  const {bottom} = useSafeAreaInsets();

  return (
    <PageContainer
      {...getTestId('PageContainer.c12560b7-ebd2-4a5f-b26e-5b497fb7702a')}
      withBottomPadding={false}
      withPadding={false}
      withScroll={false}>
      <AppHeader
        headerText={t('IntTransfer.BeneficiaryDetails.Header')}
        rightIcon={[{icon: 'Cancel', action: goBack}]}
      />
      <Form

        {...getTestId('Form.51119e56-df7b-4595-ae00-12c11287f998')}
        initialValues={{
          firstName: props.route.params.firstName,
          lastName: props.route.params.lastName,
          fullName: props.route.params.fullName,
          middleName: props.route.params.middleName,
        }}
        onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, resetForm, dirty}) => (
          <FormBody
            {...getTestId('FormBody.1f53434b-5361-4309-9358-a1b308fe286f')}
            withScroll={false}
            containerStyle={{
              flex: 1,
              backgroundColor: AppStylesV2.background_default,
              paddingBottom: bottom + 20,
            }}>
            <TextV2
              {...getTestId('TextV2.1f53434b-5361-4309-9358-a1b308fe286g')}
              size={24}
              weight={'bold'}
              align={'left'}
              style={{
                marginTop: 12,
              }}>
              {t('IntTransfer.BeneficiaryDetails.Section')}
            </TextV2>
            {['YEM', 'EGY'].indexOf(props.route.params.country) > -1 && (
              <>
                <Field
                  {...getTestId('Field.d93004a7-36a8-49ad-bbaa-fa93d556e316')}
                  name={'firstName'}
                  label={t('IntTransfer.BeneficiaryDetails.Label1')}
                  component={InputField}
                  style={{marginVertical: 3, marginTop: 20}}
                />
                <Field
                  {...getTestId('Field.4501a1b6-7e3b-4800-8d65-92fdca3c6bde')}
                  name={'middleName'}
                  label={t('IntTransfer.BeneficiaryDetails.Label2')}
                  component={InputField}
                  style={{marginVertical: 3}}
                />
                <Field
                  {...getTestId('Field.b0272e49-1aa8-4bb6-93cd-791c7c51c344')}
                  name={'lastName'}
                  label={t('IntTransfer.BeneficiaryDetails.Label3')}
                  component={InputField}
                  style={{marginVertical: 3}}
                />
              </>
            )}

            {['YEM', 'EGY'].indexOf(props.route.params.country) === -1 && (
              <>
                <Field
                  name={'fullName'}
                  label={t('beneficiaries.fullName')}
                  component={InputField}
                  style={{marginVertical: 3, marginTop: 20}}
                  maxLength={50}
                />
              </>
            )}
            {/* <Field
              {...getTestId('Field.34b21a89-38ef-4ce1-812d-4cb93b35d7b6')}
              name={'secondLastName'}
              label={t('IntTransfer.BeneficiaryDetails.Label4')}
              component={InputField}
              style={{marginVertical: 3}}
            /> */}
            <View
              {...getTestId('View.fded6e2f-ef87-4d08-bcb4-3f128a24facc')}
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                marginTop: 20,
              }}>
              <Button
                {...getTestId('Button.fded6e2f-ef87-4d08-bcb4-3f128a24facd')}
                label={t('Update2.Button')}
                action={handleSubmit}
                shape={'round'}
                type={'primary'}
                loading={isSubmitting}
                disabled={isSubmitting || !dirty}
              />
            </View>
          </FormBody>
        )}
      </Form>
    </PageContainer>
  );
};
