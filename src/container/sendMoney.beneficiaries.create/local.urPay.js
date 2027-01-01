// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Modal, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';

import FormBody from '../../components/FormBody';
import {Form} from '../../components/Form';
import {Beneficiaries_SendMoney_Context} from './index';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/ButtonV2';
import {TransferProcess} from '../../components/TransferProcess';
import type {Beneficiaries_SendMoney_Context_Type} from './index';
import {useNavigation} from '@react-navigation/core';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useState} from 'react';

type Props = {};

export const LocalTransfer_URPay = (props: Props) => {
  const navigation = useNavigation();
  const Beneficiaries_SendMoney_States: Beneficiaries_SendMoney_Context_Type =
    React.useContext(Beneficiaries_SendMoney_Context);
  const [showEnterAmt, setShowEnterAmt] = React.useState(false);
  const [initialValues, setInitialValues] = React.useState({mobile: ''});
  const userMobileNumber = React.useRef(null);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [notAllowed, setNotAllowed] = useState(false);
  React.useEffect(() => {
    return () => {
      userMobileNumber.current = null;
    };
  });

  const closeTxn = React.useCallback((isFinished) => {
    userMobileNumber.current = null;
    setShowEnterAmt(false);
    //check if the transaction finished
    if (isFinished) {
      //todo check why the field is not cleared
      navigation.reset({
        index: 0,
        routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
      });
    }
  }, []);

  const onSubmit = React.useCallback((values: {mobile: string}) => {
    return new Promise(async (resolve, reject) => {
      userMobileNumber.current = `${
        Util.Constants.COUNTRY_CODE
      }${values.mobile.substring(1)}`;
      try {
        //check if the user has URPay account
        const response =
          await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
            mobile: userMobileNumber.current,
          });
        if (response.withError) {
          Util.Functions.isRateLimitExceeded(response?.errorCode) &&
            setNotAllowed(true);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          reject();
          return;
        } else {
          setShowEnterAmt(true);
          resolve();
        }
      } catch (e) {
        reject();
        //todo handle not found user or in-active
        if (true) {
          Util.Functions.Alert(
            t('transfer.notUrPayCustomer'),
            t('transfer.messages.3'),
            '34',
            t('transfer.yes'),
            t('transfer.no'),
            (x, isSuccess) => {
              if (isSuccess) {
                setShowEnterAmt(true);
              }
            }
          );
        } else {
          Util.Functions.isRateLimitExceeded(e.errorCode) &&
            setNotAllowed(true);
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      }
    });
  }, []);

  if (
    Beneficiaries_SendMoney_States.selectedTransferType !== 0 ||
    Beneficiaries_SendMoney_States.selectedLocalTransferType !== 0
  ) {
    return null;
  }

  return (
    <>
      <View
        {...getTestId('View.1e46e12c-d714-4894-b09c-2036a15652dd')}
        style={{flex: 1}}>
        <Form
          {...getTestId('Form.b527c710-e190-4068-8d4b-c043bb873419')}
          enableReinitialize={true}
          initialValues={initialValues}
          validateSchema={Util.FormValidations.localURPay}
          onSubmit={onSubmit}>
          {({handleSubmit, isSubmitting}) => (
            <FormBody
              {...getTestId('FormBody.2e05a5e8-4fa2-4a03-baa1-76ab6892e111')}
              handleKeyboard={true}
              backgroundColor={'transparent'}>
              <Field
                {...getTestId('Field.22ff6786-eb0b-44fd-a5bf-c6177f048c18')}
                name={'mobile'}
                placeholder={'05XXXXXX'}
                type={'number'}
                keyboardType={'phone-pad'}
                label={t('general.mobile')}
                component={InputField}
              />
              <Button
                label={t('beneficiaries.next')}
                action={handleSubmit}
                loading={isSubmitting}
                shape={'round'}
                type={'primary'}
                style={{width: '100%', marginTop: 50}}
                disabled={isSubmitting || notAllowed}
              />
            </FormBody>
          )}
        </Form>
      </View>
      {showEnterAmt && (
        <TransferProcess
          {...getTestId('TransferProcess.1e8f97b3-ea90-4883-b441-f53777e6425b')}
          transferType={'toMobile'}
          amount={null}
          sendTo={userMobileNumber.current}
          close={closeTxn}
        />
      )}
    </>
  );
};
