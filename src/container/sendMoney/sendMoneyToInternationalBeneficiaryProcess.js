// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import React, {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Keyboard, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import type {
  BeneficiaryDetails,
  GetBeneficiaryDetailsResType,
} from '../../api/beneficiaries.types';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import Button from '../../components/ButtonV2';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../components/PageContainer';
import SuccessContainer from '../../components/SuccessContainer/successContainer';
import ModalHeader from '../../components/modalHeader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SendMoneyToInternationalBeneficiaryProcessConfirmation} from './sendMoneyToInternationalBeneficiaryProcessConfirmation';
import {SendMoneyToInternationalBeneficiaryProcessDetails} from './sendMoneyToInternationalBeneficiaryProcessDetails';
import {SendMoneyToInternationalBeneficiaryProcessEnterAmount} from './sendMoneyToInternationalBeneficiaryProcessEnterAmount';
import {SendMoneyToInternationalBeneficiaryProcessOTP} from './sendMoneyToInternationalBeneficiaryProcessOTP';
import {SendMoneyToInternationalBeneficiaryProcessResult} from './sendMoneyToInternationalBeneficiaryProcessResult';
import {SendMoneyToInternationalBeneficiaryProcessTransferOptions} from './sendMoneyToInternationalBeneficiaryProcessTransferOptions';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserAvailableBalance} from 'urpay/redux/redux.selectors';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {W2WInsufficientBalance} from '../transfer/walletToWallet/sliders/w2wInsufficientBalance';
import {useTheme} from 'src/Theme/useTheme';

type routeParamsType = {
  beneficiaryId: string,
  refreshBeneficiaries: () => {},
  initialStep: number,
  reTransferDetails: {
    amount: number,
    convertedAmount: number,
    MTO: string,
    fromSAR: true,
    deliveryOption: string,
  },
  openRewards: () => {},
};

type Props = {
  route: {
    params: routeParamsType,
  },
  navigation: any,
};
type ConfirmationData = {
  txnAmt: string,
  txnCurrency: string,
  vatAmt: string,
  feeAmt: string,
  total: string,
  discount: string,
  sendAmt: string,
  moneyGramBodyDetails: GetBeneficiaryDetailsResType,
  estimatedAmount: boolean,
};
export type SendMoneyToInternationalBeneficiaryProcessContextType = {
  values: any,
  beneficiaryDetails: BeneficiaryDetails & {_exchangeRate: ?number},
  transferOption: string,
  confirmationData: ConfirmationData,
  setFormValues: (x: any) => void,
  transferParameters: any,
  setActiveStep: (step: number) => void,
  close: () => {},
  getBeneficiaryDetails: () => {},
  rewardsDetails: Object,
};
export const SendMoneyToInternationalBeneficiaryProcess = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [loading, setLoading] = React.useState(true);
  const params: routeParamsType = props?.route?.params;
  const navigation = useNavigation();
  const [values, setValues] = React.useState({
    amount: params.reTransferDetails?.amount,
    convertedAmount: params.reTransferDetails?.convertedAmount,
    fromSAR: true,
    transferOption: params.reTransferDetails?.MTO,
    deliveryOption: params.reTransferDetails?.deliveryOption,
    includeFees: false,
    rewardTier: undefined,
  });
  const [activeStep, setActiveStep] = React.useState(params.initialStep ?? 0);
  const [rewardsDetails, setRewardsDetails] = React.useState();
  const userAvailableBalance = useSelector(getUserAvailableBalance);

  const insufficientBalanceModalRef = useRef();
  React.useEffect(() => {
    getBeneficiaryDetails(params?.beneficiaryId).then();
  }, []);

  React.useEffect(() => {
    getMGRewardsDetails();
  }, []);

  const getMGRewardsDetails = async () => {
    // setRewardsDetails({
    //   campaignId:43904,
    //   blueCollarMin:100,
    //   whiteCollarMin:120,
    // });
    try {
      const response = await API.API_Calls.MoneyGram.getMoneyGramRewardsDetails(
        {}
      );
      if (response.withError === true) {
        if (response.errorCode === 'E550013') {
          return;
        }
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setRewardsDetails({
        campaignId: response.body.campaignId,
        blueCollarMin: response.body.blueCollarMinimumAmount,
        whiteCollarMin: response.body.whiteCollarMinimumAmount,
      });
    } catch (e) {
      if (e.errorCode === 'E550013') {
        return;
      }
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    }
  };

  /**
   * Get beneficiary details incase of international
   * @param beneficiaryId
   * @returns {Promise<void>}
   */
  const getBeneficiaryDetails = async (
    beneficiaryId: string,
    updatedBeneficiary: boolean
  ) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId: beneficiaryId,
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setFormValues({
        beneficiaryDetails: response.body,
        updatedBeneficiary: updatedBeneficiary === true,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    }
    setLoading(false);
  };

  const checkBeneficiaryStatus = () => {
    getBeneficiaryDetails(params.beneficiaryId).then();
  };

  const close = () => {
    if (values?.updatedBeneficiary === true) {
      props.route.params?.refreshBeneficiaries?.();
      navigation.navigate(
        PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY
      );
    }
    if (
      values?.resultData?.referenceNumber &&
      values?.resultData?.transactionReferenceId
    ) {
      const hasRewards =
        values?.sarAmount >= rewardsDetails?.whiteCollarMin
          ? 'WhiteCollar'
          : values?.sarAmount >= rewardsDetails?.blueCollarMin
            ? 'BlueCollar'
            : undefined;
      if (hasRewards !== undefined) {
        props.route.params.openRewards({
          refNum: values?.resultData?.referenceNumber,
          transactionReferenceId: values?.resultData?.transactionReferenceId,
          tier: hasRewards,
          transferOption: values?.transferOption,
        });
      }
    }
    navigation.goBack();
  };

  const getHeaderTitle = () => {
    if (
      values.beneficiaryDetails?.status === 'BLOCKED' ||
      values.beneficiaryDetails?.status === 'UNDERREVIEW' //TODO: fix this
    ) {
      return '';
    }
    if (activeStep == 0) {
      return t('beneficiaries.enterTheAmount');
    } else if (activeStep == 1) {
      return t('beneficiaries.transferOptions');
    } else if (activeStep === 2) {
      return t('beneficiaries.internationalTransfer');
    } else if (activeStep === 3) {
      return t('beneficiaries.confirmation');
    } else {
      return '';
    }
  };

  const getSubTitle = () => {
    if (activeStep === 1) {
      return t('beneficiaries.messages.transferOptions');
    } else if (activeStep === 2) {
      return t('beneficiaries.messages.34');
    } else if (activeStep === 3) {
      return t('beneficiaries.messages.39');
    } else {
      return '';
    }
  };

  const handleBack = () => {
    if (activeStep == 0) {
      props.navigation.goBack();
    } else {
      setActiveStep(activeStep - 1);
    }
  };

  const setFormValues = (newValues: Object) => {
    setValues((prev) => ({
      ...prev,
      ...newValues,
    }));
  };
  const openRemainingBalanceModal = () => {
    Keyboard.dismiss();
    insufficientBalanceModalRef.current.open();
  };

  return (
    <>
      <View
        {...getTestId('View.5c93f70f-80c9-4afc-bf24-e6f3e59004cd')}
        style={{
          backgroundColor: AppStylesV2.background_light,
          height: '100%',
        }}>
        <ModalHeader
          {...getTestId('ModalHeader.c65b0409-5a26-4d8f-a56b-bac5f9b5f1d1')}
          title={getHeaderTitle()}
          subTitle={getSubTitle()}
          withBack={
            activeStep !== 0 &&
            !(activeStep >= 4) &&
            !(params.initialStep === 2 && activeStep === 2)
          }
          onClose={close}
          backAction={handleBack}
          style={{paddingHorizontal: 30}}
        />
        {loading ? (
          <View
            {...getTestId('View.ed724adc-2ae2-4377-af2c-1b0d42a09fbb')}
            style={{paddingVertical: 50}}>
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.ba57e932-0a09-458d-bab5-cce219829289'
              )}
            />
          </View>
        ) : values.beneficiaryDetails?.status === 'BLOCKED' ||
          values.beneficiaryDetails?.status === 'UNDERREVIEW' ? (
          <View
            {...getTestId('View.5fe608ec-8de3-4a30-bf51-3a07714e6468')}
            style={{marginHorizontal: AppStylesV2.page_padding}}>
            <SuccessContainer
              {...getTestId(
                'SuccessContainer.63440cff-fc86-4ec2-beb5-b4fe96cf0069'
              )}
              iconName={'VerificationAnimation'}
              message={t('beneficiaries.messages.23', {
                nickName: values.beneficiaryDetails?.firstName,
              })}
            />
            <Button
              label={t('beneficiaries.messages.24')}
              action={checkBeneficiaryStatus}
              type={'primary'}
              style={{marginTop: 20}}
            />
          </View>
        ) : (
          <PageContainer
            {...getTestId('PageContainer.40d57759-36a8-4c98-bd36-f116a1b9615c')}
            bgColor={AppStylesV2.background_light}
            withPadding={false}
            withScroll={true}
            withBottomPadding={false}>
            <MultiStepFlow
              {...getTestId(
                'MultiStepFlow.e14cc524-9716-4239-8932-9ce50f90d143'
              )}
              activeStep={activeStep}
              unmountComp={false}
              keepComponentIndex={[0]}
              states={{
                values: values,
                setFormValues: setFormValues,
                setActiveStep: setActiveStep,
                getBeneficiaryDetails: getBeneficiaryDetails,
                closeModal: close,
                refreshBeneficiaries: props.route.params.refreshBeneficiaries,
                rewardsDetails: rewardsDetails,
                openRemainingBalanceModal,
              }}>
              <SendMoneyToInternationalBeneficiaryProcessEnterAmount
                {...getTestId(
                  'SendMoneyToInternationalBeneficiaryProcessEnterAmount.2938574b-2fd8-44ee-a322-087a91ed7ed6'
                )}
              />
              <SendMoneyToInternationalBeneficiaryProcessTransferOptions
                {...getTestId(
                  'SendMoneyToInternationalBeneficiaryProcessTransferOptions.610b6f78-080d-4d53-a3b0-ae4d2c9a941d'
                )}
              />
              <SendMoneyToInternationalBeneficiaryProcessDetails
                {...getTestId(
                  'SendMoneyToInternationalBeneficiaryProcessDetails.9914f528-5d85-4541-848a-40de3d4eab1f'
                )}
              />
              <SendMoneyToInternationalBeneficiaryProcessConfirmation
                {...getTestId(
                  'SendMoneyToInternationalBeneficiaryProcessConfirmation.bedb02fc-cf47-49e2-89b8-7608f9b726c9'
                )}
              />
              <SendMoneyToInternationalBeneficiaryProcessOTP
                {...getTestId(
                  'SendMoneyToInternationalBeneficiaryProcessOTP.e6a9ad20-a066-4904-9e9f-3e8f46cc4444'
                )}
              />
              <SendMoneyToInternationalBeneficiaryProcessResult
                {...getTestId(
                  'SendMoneyToInternationalBeneficiaryProcessResult.2fd99b5b-98ea-4c0c-bfde-0a187abb785a'
                )}
              />
            </MultiStepFlow>
            <SliderModalV2
              {...getTestId(
                'SliderModalV2.e5029d66-64f2-4e82-b7dd-29962d9bc5ce'
              )}
              ref={insufficientBalanceModalRef}
              snapPoint={470}
              bgColor={AppStylesV2.background_default}>
              <W2WInsufficientBalance
                {...getTestId(
                  'W2WInsufficientBalance.6c308b52-34f2-4bbc-ab05-5146b5faa47d'
                )}
                remainingBalance={userAvailableBalance}
                closeModal={() => {
                  insufficientBalanceModalRef.current.close();
                  setActiveStep(0);
                }}
                action={() => {
                  insufficientBalanceModalRef.current.close();
                  navigation.navigate('TopUpRoutes');
                }}
              />
            </SliderModalV2>
          </PageContainer>
        )}
      </View>
    </>
  );
};

export default SendMoneyToInternationalBeneficiaryProcess;
