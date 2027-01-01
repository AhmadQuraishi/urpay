// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';

import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import Card from '../../components/Card';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import type {BeneficiaryDetails} from '../../api/beneficiaries.types';
import {SendMoneyToLocalBeneficiaryProcessEnterAmount} from './sendMoneyToLocalBeneficiaryProcessEnterAmount';
import {SendMoneyToLocalBeneficiaryProcessConfirmation} from './sendMoneyToLocalBeneficiaryProcessConfirm';
import {SendMoneyToLocalBeneficiaryProcessResult} from './sendMoneyToLocalBeneficiaryProcessResult';

import API from 'urpay/api';
import {SetToast, SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      beneficiaryId: string,
      initialStep: number,
      amount: number,
      isResend: boolean,
    },
  },
};
type ConfirmationData = {
  txnAmt: string,
  txnCurrency: string,
  purpose: string,
  note: string,
  vatAmt: string,
  feeAmt: string,
  total: string,
};
export type SendMoneyToLocalBeneficiaryProcessContextType = {
  values: any,
  benefDetails: BeneficiaryDetails,
  confirmationData: ConfirmationData,
  txnId: string,
  setConfirmationData: (x: ConfirmationData) => void,
  setActiveStep: (step: number) => void,
  setTxnId: (txnId: string) => void,
  isResend: boolean,
};
export const SendMoneyToLocalBeneficiaryProcess = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const params = props.route.params;
  const [width, setWidth] = React.useState<number>(0);
  const [values, setValues] = React.useState({
    amount: props.route.params.amount || 0,
  });
  const [confirmationData, setConfirmationData] = React.useState(null);
  const [executeData, setExecuteData] = React.useState({});
  const [txnId, setTxnId] = React.useState(null);
  const [beneficiaryDetails, setBeneficiaryDetails] = React.useState<
    number | null,
  >(null);
  const [activeStep, setActiveStep] = React.useState(
    props.route.params.initialStep || 0
  );
  const withoutSave = params.withoutSave;
  const dataToSend = params.dataToSend;
  const onLayout = ({nativeEvent}) => {
    setWidth(nativeEvent?.layout.width);
  };

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    getBeneficiaryDetails(props.route?.params?.beneficiaryId).then();
  }, []);

  const goBack = () => {
    // dispatch(SetIsTabsShowing(true));
    props.navigation.goBack();
  };

  /**
   * Get beneficiary details incase of international
   * @param beneficiaryId
   * @returns {Promise<void>}
   */
  const getBeneficiaryDetails = async (beneficiaryId: string) => {
    if (!withoutSave) {
      try {
        var response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
          beneficiaryId: beneficiaryId,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return;
      }

      try {
        setBeneficiaryDetails(response.body);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else {
      setBeneficiaryDetails(dataToSend);
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.a1f6aea2-7d6c-45db-97e8-b076a2033b4e')}
      withScroll={true}
      withPadding={false}
      bounces={false}
      bgColor={AppStylesV2.background_default}
      style={{flex: 1}}>
      <AppHeader
        withCurve={true}
        icon={'ArrowUpWithLine'}
        leftIcon={{icon: 'Back', action: goBack}}
        showHeaderTextAsTitle={true}
        headerText={t('beneficiaries.sendToLocalBeneficiary')}
      />
      {/* <PageContainer
        {...getTestId('PageContainer.2e3ff69e-3038-4046-943d-a36f0cd9f386')}
        withPadding={true}
        withScroll={true}> */}
      <View
        style={{
          paddingTop: 20,
          marginHorizontal: 16,
          backgroundColor: AppStylesV2.background_light,
          borderRadius: 16,
          overflow: 'hidden',
          // height: '100%',
        }}>
        {beneficiaryDetails === null ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.87caf347-3c88-43d0-9f6f-5de3b1e531ab'
            )}
          />
        ) : (
          <View
            {...getTestId('View.9d40b1f0-6ab0-4463-aaa0-f40d98095db9')}
            onLayout={onLayout}>
            <MultiStepFlow
              {...getTestId(
                'MultiStepFlow.ec300d1e-08b3-49d1-a168-bfce154f6fc8'
              )}
              states={{
                values: values,
                benefDetails: beneficiaryDetails,
                confirmationData: confirmationData,
                executeData: executeData,
                setExecuteData: setExecuteData,
                setConfirmationData: setConfirmationData,
                setFormData: setValues,
                setActiveStep: setActiveStep,
                setTxnId: setTxnId,
                txnId: txnId,
                isResend: props.route.params.isResend,
              }}
              mainWidth={width}
              activeStep={activeStep}
              style={{backgroundColor: AppStylesV2.background_light}}
              innerContainerStyle={{
                backgroundColor: AppStylesV2.background_light,
              }}>
              <SendMoneyToLocalBeneficiaryProcessEnterAmount
                {...getTestId(
                  'SendMoneyToLocalBeneficiaryProcessEnterAmount.50c12bf4-06c8-43b3-a99d-ce62ecfa2997'
                )}
              />
              <SendMoneyToLocalBeneficiaryProcessConfirmation
                {...getTestId(
                  'SendMoneyToLocalBeneficiaryProcessConfirmation.94aa26f8-e5c7-4433-87fe-617be4025006'
                )}
              />
              <SendMoneyToLocalBeneficiaryProcessResult
                {...getTestId(
                  'SendMoneyToLocalBeneficiaryProcessResult.099d6b0d-8c89-45f0-a95d-a402483058db'
                )}
              />
            </MultiStepFlow>
          </View>
        )}
      </View>
      {/* </PageContainer> */}
    </PageContainer>
  );
};
