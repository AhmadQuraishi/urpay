import React, {forwardRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {Loader} from '../../components/Loader';
import {ThankYou} from './thankyou';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import getTestId from 'src/util/getTestId';
import {TFResolveReceiverForm} from 'src/container/Transactions.tfResolve/tfResolveReceiverInfoForm';
import {useTheme} from 'src/Theme/useTheme';

export const Transfast_Resolve = forwardRef((props, ref) => {
  const transactionDetails = props.route.params?.transactionDetails;
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const navigation = useNavigation();
  const route = useRoute();
  const {AppStylesV2} = useTheme();

  const userWallets = useSelector(getUserWallets);

  const resolveTransaction = async (dataToSend) => {
    try {
      setLoading(true);
      const request = {
        ...dataToSend,
        transactionReferenceNumber: transactionDetails?.transactionReferenceId,
        externalTransactionId: transactionDetails?.externalTransactionId,
        walletNumber: userWallets[0].id,
      };
      let response = await API.API_Calls.Transfast.resolveTransfast(request);

      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      dispatch(SetToast(t('IntTransfer.CompleteInfo.SuccessMsg'), 'success'));
      if (route.params?.onSuccess) {
        await route.params?.onSuccess();
      }
      setLoading(false);
      setStep(1);
    } catch (e) {
      console.error(e);
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const setStep = (step) => {
    setActiveStep(step);
  };

  return (
    <>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.37237d35-92cd-4f1e-94fe-4d29091531d8')}
        unmountComp={false}
        keepComponentIndex={[0]}
        activeStep={activeStep}
        style={{backgroundColor: AppStylesV2.background_default}}
        states={{
          setActiveStep: setStep,
          resolveTransaction: resolveTransaction,
          close: navigation.goBack,
          transactionDetails: transactionDetails,
        }}>
        <TFResolveReceiverForm
          {...getTestId(
            'MgResolveReceiverForm.37237d35-92cd-4f1e-94fe-4d29091531d9'
          )}
        />
        <ThankYou
          {...getTestId('ThankYou.37237d35-92cd-4f1e-94fe-4d29091531d0')}
        />
      </MultiStepFlow>
      <Loader visible={loading} />
    </>
  );
});
