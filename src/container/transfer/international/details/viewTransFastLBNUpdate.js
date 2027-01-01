// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../../../components/ButtonV2';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import { useNavigation } from '@react-navigation/native';
import styles from '../../style';
import Text from '../../../../components/TextV2';
import InputField from '../../../../components/InputFieldsV2/textInput';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { useRoute } from '@react-navigation/core';
import { Form } from 'src/components/Form';
import { Field } from 'formik';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { useDispatch } from 'react-redux';

export const ViewTransfastLebanonUpdate = () => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  console.log(route.params);

  const beneficiaryDetails = useMemo(
    () => route?.params?.beneficiaryDetails,
    [route?.params?.beneficiaryDetails]
  );
  const onSubmit = useCallback(async (values) => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Beneficiaries.editBeneficiaryDetails(
        {
          beneficiaryId: beneficiaryDetails?.beneficiaryId,
          mobile: values.mobile,
        }
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        await route.params?.onSuccess?.(response.body.beneficiaryId, true);
        navigation.goBack();
        dispatch(SetToast(t('IntTransfer.AddNum.SuccessMsg'), 'success'));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
    } finally {
      setLoading(false);
    }
  }, []);

  const validateDynamicField = (field, value) => {
    let error = '';
    const reg = new RegExp(field.validation);
    if (reg.test(value) === false) {
      error = t('InTransfer.Length.ErrorMsg');
    }
    if (!value) {
      error = t('beneficiaries.pleaseEnter');
    }
    return error;
  };

  return (
    <View
      {...getTestId('View.e271a861-c490-4e27-9eb2-93c2fa21a8a1')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <AppHeader
        {...getTestId('AppHeader.d8647c8a-90c8-4eb9-8025-54bfad26fd22')}
        statusBarStyle={'dark-content'}
        headerText={t('IntTransfer.TransfastNum.Header')}
        leftIcon={{
          icon: 'ArrowLeft',
          action: navigation.goBack,
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.d8647c8a-90c8-4eb9-8025-54bfad26fd21')}
        bgColor={AppStylesV2.background_default}
        withPadding={true}
        withScroll={false}
        withBottomPadding={false}
        style={{ padding: 15 }}
      >
        <Form
          {...getTestId('Form.7ef85560-f6f2-4782-892d-d67feaf99f36')}
          initialValues={{}}
          onSubmit={onSubmit}
        >
          {({ dirty, handleSubmit, isValid }) => (
            <View
              style={{ flex: 1 }}
              {...getTestId('View.7ef85560-f6f2-4782-892d-d67feaf99f38')}
            >
              <ScrollView
                keyboardShouldPersistTaps={'handled'}
                style={{ flex: 1 }}
                {...getTestId('View.7ef85560-f6f2-4782-892d-d67feaf99f39')}
              >
                <Text
                  {...getTestId('Text.d4abbc00-e3c9-4e05-ab59-00ba3b2f9f93')}
                  size={24}
                  weight={'bold'}
                  align={'left'}
                  style={{
                    marginTop: 16,
                  }}
                >
                  {t('IntTransfer.TransfastNum.Placeholder')}
                </Text>
                <Text
                  {...getTestId('Text.d4abbc00-e3c9-4e05-ab59-00ba3b2f9f93')}
                  size={14}
                  weight={'light'}
                  align={'left'}
                  style={{
                    marginTop: 8,
                  }}
                >
                  {t('IntTransfer.TransfastNum.Description')}
                </Text>
                <Field
                  {...getTestId('Field.fe73552a-19ee-4569-bc33-6c091ec110d3')}
                  name={'mobile'}
                  validate={validateDynamicField.bind(this, {
                    type: 'mandatory',
                    validation: '^[1-9]\\d{6,7}$',
                    isLOV: false,
                  })}
                  label={t('IntTransfer.TransfastNum.Placeholder')}
                  placeholder={t('IntTransfer.TransfastNum.Placeholder')}
                  type={'number'}
                  style={style.fieldStyle}
                  keyboardType={'phone-pad'}
                  maxLength={8}
                  autoFocus
                  returnKeyType={'done'}
                  onSubmitEditing={handleSubmit}
                  component={InputField}
                />
              </ScrollView>
              <Button
                {...getTestId('Button.be955cad-42f8-4ae9-97b3-79b1ee49ea2d')}
                label={t('Save.Button')}
                action={handleSubmit}
                loading={loading}
                disabled={!dirty || !isValid || loading}
              />
            </View>
          )}
        </Form>
        <SafeAreaView />
      </PageContainer>
    </View>
  );
};
