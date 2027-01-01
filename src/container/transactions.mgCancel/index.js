// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback} from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Field} from 'formik';
import {useTranslation} from 'react-i18next';

import PageContainer from '../../components/PageContainer';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Button from '../../components/ButtonV2';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {AppHeader} from '../../components/AppHeaderV2';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import TextV2 from '../../components/TextV2';
import RadioButton from '../../components/InputFieldsV2/RadioButton';
import {useRoute} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/core';
import moment from 'moment';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      id: string,
      onSuccess: () => void,
      transactionTimestamp?: string,
    },
  },
};

export const Moneygram_Cancel = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const route = useRoute();

  const userWallets = useSelector(getUserWallets);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const isH2H = route.params?.mto === Util.Constants.TRANSFER_OPTIONS.H2H;
  const isWesternUnion =
    props.route?.params?.mto === Util.Constants.TRANSFER_OPTIONS.WU;

  const onSubmit = useCallback(
    (values) => {
      return new Promise(async (resolve, reject) => {
        try {
          let response;
          if (isWesternUnion) {
            response =
              await API.API_Calls.WesternUnion.cancelWesternUnionTransaction({
                transactionId: props.route.params.id,
                reason: values.reason,
                externalTransactionReferenceId:
                  props.route.params.externalTransactionReferenceId,
              });
          } else if (isH2H) {
            response = await API.API_Calls.TahweelAlrajhi.cancelH2HTransfer({
              transactionTimestamp: moment(
                route.params?.transactionTimestamp
              ).format(moment.HTML5_FMT.DATETIME_LOCAL_MS + '+03:00'),
              transactionId: route.params?.id,
              customerCancellationCode: values.reason,
            });
          } else if (
            route.params?.transactionRequestType ===
            Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH
          ) {
            response = await API.API_Calls.Ria.riaCancelTransfer({
              externalTransactionReferenceId:
                route.params?.externalTransactionReferenceId,
              transactionReferenceId: route.params?.id,
              reversalReason: Util.Constants.MONEY_GRAM_CANCEL_REASON.find(
                (v) => v.value === values.reason
              ).label,
            });
          } else {
            response = await API.API_Calls.MoneyGram.canelMoneygram({
              walletNum: userWallets[0].id,
              txnRef: route?.params.id,
              reason: values.reason,
            });
          }

          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            reject();
            return;
          }
          dispatch(
            SetToast(
              t(
                isH2H
                  ? 'IntTransfer.ancelReeSuc.SuccessMsg'
                  : 'IntTransfer.CancelTran.SuccessMsg'
              ),
              'success'
            )
          );
          if (route.params?.onSuccess) {
            route.params?.onSuccess();
          }
          navigation.goBack();
        } catch (e) {
          reject();
          dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
      });
    },
    [dispatch, isH2H, navigation, route.params, t, userWallets]
  );

  const {bottom} = useSafeAreaInsets();

  return (
    <PageContainer
      {...getTestId('PageContainer.769dd891-b8b5-429d-b1db-d4a6cc77487b')}
      withBottomPadding={false}
      withPadding={false}
      withScroll={false}>
      <AppHeader
        headerText={t('InTransfer.CancelTra2.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            action: navigation.goBack,
          },
        ]}
      />
      <Form
        {...getTestId('Form.c0edc775-deaf-4526-8749-7e8f19e6b852')}
        initialValues={{reason: ''}}
        validateSchema={Util.FormValidations.mgCancel}
        onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, values}) => (
          <FormBody
            {...getTestId('FormBody.f1f9ee6a-29c2-4a60-9582-d88a645e09bc')}
            withScroll={false}
            containerStyle={{
              flex: 1,
              backgroundColor: AppStylesV2.background_default,
              paddingBottom: bottom + 20,
            }}>
            <TextV2
              {...getTestId('TextV2.a667890d-4d30-4591-9517-6b4f5acb9426')}
              size={24}
              weight={'bold'}
              align={'left'}
              style={{
                marginTop: 12,
              }}>
              {t('InTransfer.CancelTra2.Section')}
            </TextV2>
            <Field
              {...getTestId('Field.25a869ff-785d-496b-ac39-c95a31682c5c')}
              name={'reason'}
              component={RadioButton}
              type={'filled'}
              style={{marginTop: 20}}
              value={'NO_RCV_LOC'}
              options={Util.Constants.MONEY_GRAM_CANCEL_REASON}
            />
            <View
              {...getTestId('View.d341d047-2b45-4e8e-a34b-24ac00723799')}
              style={{
                marginTop: 20,
                justifyContent: 'flex-end',
                flex: 1,
              }}>
              <Button
                {...getTestId('Button.d341d047-2b45-4e8e-a34b-24ac00723800')}
                label={t('Confirm.Button')}
                disabled={!values.reason}
                action={handleSubmit}
                shape={'round'}
                type={'primary'}
                loading={isSubmitting}
              />
            </View>
          </FormBody>
        )}
      </Form>
    </PageContainer>
  );
};
