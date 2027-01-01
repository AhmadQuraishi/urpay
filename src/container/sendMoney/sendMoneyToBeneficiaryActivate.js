// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';

import PageContainer from '../../components/PageContainer';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {SendMoneyToBeneficiaryIVR_Result} from './sendMoneyToBeneficiaryIVR_Result';
import {SendMoneyToBeneficiaryIVR} from './sendMoneyToBeneficiaryIVR';
import ModalHeader from '../../components/modalHeader';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      beneficiaryId: string,
    },
  },
};

export const SendMoneyToBeneficiaryActivate = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [beneficiaryDetails, setBeneficiaryDetails] = React.useState(null);

  React.useEffect(() => {
    getBeneficiaryDetails().then();
    dispatch(SetIsTabsShowing(false));
    return () => {
      if (navigation.getState()?.routes[0]?.name !== 'morenav') {
        dispatch(SetIsTabsShowing(true));
      }
    };
  }, []);

  const getBeneficiaryDetails = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: props.route.params.beneficiaryId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }
      setLoading(false);
      setBeneficiaryDetails(response.body);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const close = () => {
    navigation.goBack();
  };

  const setStep = (step: number) => {
    setActiveStep(step);
  };

  const onSuccess = () => {
    setActiveStep(1);
  };

  return (
    <View
      {...getTestId('View.65f3c7d7-d576-41a7-aadd-c5b86125ba30')}
      style={{backgroundColor: AppStylesV2.background_light, height: '100%'}}>
      <ModalHeader
        {...getTestId('ModalHeader.e6666fb3-b063-41fd-8017-06a4fdc1e661')}
        onClose={close}
        style={{paddingHorizontal: 20}}
      />
      <PageContainer
        {...getTestId('PageContainer.acb083a9-8308-4032-8dae-2ae28a1f24be')}
        bgColor={AppStylesV2.background_light}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        style={{marginTop: 15, height: '100%'}}>
        {beneficiaryDetails ? (
          <MultiStepFlow
            {...getTestId('MultiStepFlow.f3562a59-59be-40cd-80ce-bfb4b2f9c0b6')}
            activeStep={activeStep}
            unmountComp={false}
            keepComponentIndex={[0]}
            states={{
              values: beneficiaryDetails,
              setActiveStep: setStep,
              close: close,
              onSuccess: onSuccess,
            }}>
            <SendMoneyToBeneficiaryIVR
              {...getTestId(
                'SendMoneyToBeneficiaryIVR.428c610a-e3ab-4bf0-b1b2-202f6af1c6cc'
              )}
              triggerBankConfirm={true}
            />
            <SendMoneyToBeneficiaryIVR_Result
              {...getTestId(
                'SendMoneyToBeneficiaryIVR_Result.9722d17c-819a-4a2c-826d-2053b545764c'
              )}
            />
          </MultiStepFlow>
        ) : (
          <View
            {...getTestId('View.6f290234-22e9-4f78-a98e-6ae41581b81c')}
            style={{marginVertical: AppStylesV2.page_padding}}>
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.83e6ac8a-77c9-4bb8-8e4c-fc3fff9f0e88'
              )}
            />
          </View>
        )}
      </PageContainer>
    </View>
  );
};
