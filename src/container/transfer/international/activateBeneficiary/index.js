// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../../../components/PageContainer';
import {MultiStepFlow} from '../../../../components/MultiStepFlow/multiStepFlow';
import API from '../../../../api';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {IVR} from './ivr';
import {IVR_Result} from './ivrResult';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      beneficiaryId: string,
      refreshBeneficiaries: () => {},
      ivrRequestId?: string,
    },
  },
};

export const ActivateBeneficiary = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [values, setValues] = React.useState(null);

  React.useEffect(() => {
    getBeneficiaryDetails().then();
    dispatch(SetIsTabsShowing(false));
    // TODO fix this
    // No need show the tab bar ignoring this
    /*return () => {
      if (navigation.getState()?.routes[0]?.name !== 'morenav') {
         dispatch(SetIsTabsShowing(true));
      }
    };*/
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
      setValues({
        beneficiaryDetails: response.body,
        ivrRequestId: props.route.params.ivrRequestId,
      });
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
      {...getTestId('View.12666361-829c-4c36-860e-9db1b20914c2')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        height: '100%',
      }}>
      <PageContainer
        {...getTestId('PageContainer.c2d5ec36-0667-43fc-a079-ffac50ad8d1c')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        style={{height: '100%'}}>
        {values ? (
          <MultiStepFlow
            {...getTestId('MultiStepFlow.a1f56371-f7a1-4076-90f9-9670753cf7dc')}
            activeStep={activeStep}
            unmountComp={false}
            keepComponentIndex={[0]}
            states={{
              values: values,
              setActiveStep: setStep,
              close: close,
              onSuccess: onSuccess,
              refreshBeneficiaries: props.route.params.refreshBeneficiaries,
            }}>
            <IVR
              {...getTestId('IVR.85bcb9ff-3e0e-4a14-8802-c373efdc5639')}
            />
            <IVR_Result
              {...getTestId('IVR_Result.b903d2ef-0b4f-491e-9cf1-b09af94b17c8')}
            />
          </MultiStepFlow>
        ) : (
          <View
            {...getTestId('View.8fddadb1-cc19-4596-b8ca-22cbdb061132')}
            style={{marginVertical: AppStylesV2.page_padding}}>
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.7ca5a7c0-88d5-49f6-828c-9bbba82cf69f'
              )}
            />
          </View>
        )}
      </PageContainer>
    </View>
  );
};
