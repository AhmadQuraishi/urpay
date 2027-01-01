// @flow
import getTestId from 'urpay/utils/getTestId';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { AppHeader } from '../../components/AppHeaderV2';
import PageContainer from '../../components/PageContainer';
import { TextV2 } from 'src/components';
import { Util } from 'src/util';
import FormBody from '../../components/FormBody';
import { Field } from 'formik';
import moment from 'moment/moment';
import { Form } from '../../components/Form';
import { SelectInput } from '../../components/InputFieldsV2/SelectInput';
import { Tabs } from '../../components/TabsV2/tabs';
import { useRoute } from '@react-navigation/core';
import ButtonV2 from '../../components/ButtonV2';
import { ActivityIndicator } from 'src/components/ActivityIndicator';
import API from 'urpay/api';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { DatePicker } from 'src/components/InputFieldsV2/datePicker';
import { useTheme } from 'src/Theme/useTheme';

const recordPerCall = 100;

const AllTransfersFilter = () => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const [beneficiaries, setBeneficiaries] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const getBeneficiaries = useCallback(async () => {
    setLoading(true);
    const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
      limit: recordPerCall,
      offset: 0,
      type: 'INTERNATIONAL',
    });

    if (response.withError === true) {
      dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      return;
    }

    const totalPages = response.body.count / recordPerCall;
    const beneficiariesLabelValue = [];
    response.body.beneficiariesList.forEach((ben) => {
      beneficiariesLabelValue.push({
        label: ben.accountHolderName,
        value: ben.beneficiaryId,
      });
    });
    const allPagesCalls = [];
    if (totalPages > 1) {
      for (let x = 1; x < totalPages; x++) {
        allPagesCalls.push(
          API.API_Calls.Beneficiaries.getBeneficiaries({
            limit: recordPerCall,
            offset: x * recordPerCall,
            type: 'INTERNATIONAL',
          })
        );
      }
      const responses = await Promise.all(allPagesCalls);
      responses.forEach((res) => {
        res.body.beneficiariesList.forEach((ben) => {
          beneficiariesLabelValue.push({
            label: ben.accountHolderName,
            value: ben.beneficiaryId,
          });
        });
      });
    }

    setBeneficiaries(beneficiariesLabelValue);
    setLoading(false);
  }, [dispatch]);

  useEffect(() => {
    getBeneficiaries();
  }, []);

  const onSubmit = useCallback(
    (values, actions) => {
      actions.setSubmitting(false);
      if (values.beneficiary) {
        const beneficiaryIndex = beneficiaries.findIndex(
          (ben) => ben.value === values.beneficiary
        );
        values.beneficiary = beneficiaries[beneficiaryIndex];
      }
      if (values.mto) {
        const mtos = getMTOsList(t);
        const mtoIndex = mtos.findIndex((mto) => mto.value === values.mto);
        values.mto = mtos[mtoIndex];
      }
      route.params?.onSearch(values);
      navigation.goBack();
    },
    [beneficiaries, navigation, route.params, t]
  );

  const clearAll = useCallback(() => {
    route.params?.onSearch({});
    navigation.goBack();
  }, [navigation, route.params]);

  const options = useRef([
    { text: t('transfer.today'), value: 'today' },
    { text: t('transfer.yesterday'), value: 'yesterday' },
    { text: t('transfer.last7Days'), value: 'last7Days' },
    { text: t('transfer.dateRange'), value: 'dateRange' },
  ]);

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.dfa30a91-c7f6-4a5c-a3f2-29eb3a6cda98')}
      style={{ backgroundColor: AppStylesV2.background_default, flex: 1 }}
    >
      <AppHeader disableSafeArea 
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('OB.Filter.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.eb79ded7-36b6-48ac-832c-b79536110642')}
        bgColor={AppStylesV2.background_default}
        withScroll={true}
        withBottomPadding={true}
      >
        {isLoading && (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.ad093cef-adf8-4a48-9b42-015dd41c8b0e'
            )}
            size="small"
            style={{ marginTop: 10 }}
          />
        )}
        {!isLoading && (
          <Form
            {...getTestId('Form.449f06e2-0c21-4d67-8e81-9a920e32356e')}
            enableReinitialize
            initialValues={route.params?.initialValues || {}}
            onSubmit={onSubmit}
          >
            {({
              handleSubmit,
              isSubmitting,
              setFieldValue,
              values,
              dirty,
              resetForm,
            }) => {
              return (
                <View
                  {...getTestId('View.b2ae6eee-3458-4a69-b11c-1f1cb98b8064')}
                  style={{ flex: 1 }}
                >
                  <FormBody
                    {...getTestId(
                      'FormBody.854431f7-4146-487e-b69d-b5d4b0568040'
                    )}
                    withScroll={true}
                    withPagePadding={false}
                    backgroundColor={AppStylesV2.background_default}
                  >
                    <TextV2
                      {...getTestId(
                        'TextV2.e7b5899f-5495-4492-a567-8822b0c8401a'
                      )}
                      size={24}
                      weight={'regular'}
                      align={'left'}
                      style={{
                        marginTop: 24,
                      }}
                    >
                      {t('FilterBy.Section1')}
                    </TextV2>
                    <Field
                      {...getTestId(
                        'Field.44125537-9d34-4b9c-a0da-ebd7f39f7b4b'
                      )}
                      name={'beneficiary'}
                      component={SelectInput}
                      keyboardType={'numeric'}
                      label={t('InTransfer.FilterBy.DropDown1')}
                      placeholder={t('InTransfer.FilterBy.DropDown1')}
                      options={beneficiaries}
                      style={{ marginTop: 12 }}
                    />

                    <TextV2
                      {...getTestId(
                        'TextV2.e7b5899f-5495-4492-a567-8822b0c8401a'
                      )}
                      size={24}
                      weight={'regular'}
                      align={'left'}
                      style={{
                        marginTop: 24,
                      }}
                    >
                      {t('SortBy.Section2')}
                    </TextV2>
                    <Field
                      {...getTestId(
                        'Field.44125537-9d34-4b9c-a0da-ebd7f39f7b4b'
                      )}
                      name={'mto'}
                      component={SelectInput}
                      keyboardType={'numeric'}
                      label={t('InTransfer.SortBy.DropDown')}
                      placeholder={t('InTransfer.SortBy.DropDown')}
                      options={getMTOsList(t)}
                      style={{ marginTop: 12 }}
                    />

                    <TextV2
                      {...getTestId(
                        'TextV2.d6476972-122b-421f-b954-c11884e44c21'
                      )}
                      size={24}
                      weight={'regular'}
                      align={'left'}
                      style={{
                        marginTop: 24,
                      }}
                    >
                      {t('SortBy.Section3')}
                    </TextV2>
                    <Field
                      {...getTestId(
                        'Field.023401ec-5d7e-4794-95d1-6b561d2a4af0'
                      )}
                      component={Tabs}
                      activeTab={options.current.findIndex(
                        (v) => v.value === values.selectedDateType
                      )}
                      style={{ marginTop: 12 }}
                      onPress={(index) => {
                        setFieldValue(
                          'selectedDateType',
                          options.current[index].value
                        );
                      }}
                      name={'selectedDateType'}
                      items={options.current}
                    />
                    {values?.selectedDateType === 'dateRange' && (
                      <>
                        <Field
                          {...getTestId(
                            'Field.347f8ce7-a736-4347-957a-f7bc46a0c124'
                          )}
                          name={'dateFrom'}
                          component={DatePicker}
                          // icon={'calender2'}
                          label={t('transactions.from')}
                          placeholder={t('transactions.select')}
                          maxAllowed={
                            values.dateTo
                              ? moment(values.dateTo).toDate()
                              : new Date()
                          }
                          style={{ marginTop: 12 }}
                        />

                        <Field
                          {...getTestId(
                            'Field.07b5cda9-b3a3-426a-ac78-094563c04f01'
                          )}
                          name={'dateTo'}
                          component={DatePicker}
                          // icon={'calender2'}
                          disabled={!values.dateFrom}
                          label={t('transactions.to')}
                          placeholder={t('transactions.select')}
                          maxAllowed={new Date()}
                          minAllowed={moment(values.dateFrom).toDate()}
                          style={{ marginTop: 8 }}
                        />
                      </>
                    )}
                  </FormBody>

                  <View style={{ marginBottom: AppStylesV2.page_padding }}>
                    <ButtonV2
                      {...getTestId(
                        'ButtonV2.8048ea6d-6f6d-4857-a421-614cf747e406'
                      )}
                      label={t('ClearAll.Button')}
                      disabled={
                        route.params?.initialValues?.type == null &&
                        route.params?.initialValues?.selectedDateType == null &&
                        route.params.initialValues.beneficiary == null &&
                        route.params.initialValues.mto == null
                      }
                      containerStyle={{ marginBottom: 20 }}
                      action={clearAll}
                      type={'secondary'}
                      size={'large'}
                    />
                    <ButtonV2
                      {...getTestId(
                        'ButtonV2.a9bb538a-97ff-452d-89e5-9287a68b1ff0'
                      )}
                      label={t('Apply.Button')}
                      action={handleSubmit}
                      loading={isSubmitting}
                      disabled={!dirty}
                    />
                  </View>
                </View>
              );
            }}
          </Form>
        )}
      </PageContainer>
    </SafeAreaView>
  );
};
export default AllTransfersFilter;

const getMTOsList = (t) => {
  return [
    {
      label: t('IntTransfer.Manage.Label2'),
      value: Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_TRANSFER,
    },
    {
      label: t('IntTransfer.Manage.Label1'),
      value: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
    },
    {
      label: t('IntTransfer.Manage.Label4'),
      value: Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER,
    },
    {
      label: t('IntTransfer.Providers.Header3'),
      value: Util.Constants.TRANSACTION_REQUEST_TYPES.WU_TRANSFER,
    },
    {
      label: t('general.transactionRequestType.RIA_CASH'),
      value: Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
    },
    {
      label: t('neopGlobalWallet.Dets.Label1'),
      value: Util.Constants.SERVICE_PROVIDERS.GlobalWallet,
    },
  ];
};

const getTransactionsListTypes = (t, sign) => {
  let list;
  switch (sign) {
    case Util.Constants.TRANSACTION_TYPES.CREDIT:
      list = [
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
      ];
      break;
    case Util.Constants.TRANSACTION_TYPES.DEBIT:
      list = [
        Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
        Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST,
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK,
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
        //   Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE_EXPRESS,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_DIGITAL_CARD_ISSUANCE,
        Util.Constants.TRANSACTION_REQUEST_TYPES
          .PLATINUM_PHYSICAL_CARD_ISSUANCE,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
        Util.Constants.TRANSACTION_REQUEST_TYPES.ECOMMERCE_PAY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.MARKETPLACE_PAY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PREORDERING,
        Util.Constants.TRANSACTION_REQUEST_TYPES.SADAD_PAYMENT,
      ];
      break;
    default:
      list = [
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA,
        Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
        Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST,
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_BANK,
        Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
        /// Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE_EXPRESS,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_DIGITAL_CARD_ISSUANCE,
        Util.Constants.TRANSACTION_REQUEST_TYPES
          .PLATINUM_PHYSICAL_CARD_ISSUANCE,
        Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
        Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_TRANSFER,
        Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER,
        Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
        Util.Constants.TRANSACTION_REQUEST_TYPES.ECOMMERCE_PAY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.MARKETPLACE_PAY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PREORDERING,
        Util.Constants.TRANSACTION_REQUEST_TYPES.SADAD_PAYMENT,
        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS, //added
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_BANK,
        Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE,

        // CIN_LOYALTY
        // CIN_APPLEPAY
      ];
  }
  return list.map((x) => ({
    label: t(`general.transactionRequestType.${x}`),
    value: x,
  }));
};
