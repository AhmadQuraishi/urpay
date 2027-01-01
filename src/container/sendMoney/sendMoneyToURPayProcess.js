// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import SendMoneyToURPayProcessMobileForm from './sendMoneyToURPayProcessMobileForm';
import {SendMoneyToURPayProcessEnterAmount} from './sendMoneyToURPayProcessEnterAmount';
import {SendMoneyToURPayProcessSuccess} from './sendMoneyToURPayProcessSuccess';
import SendMoneyToURPayProcessConfirmation from './sendMoneyToURPayProcessConfirmation';
import {SendMoneyToURPayOTP} from './sendMoneyToURPayOTP';
import PageContainer from '../../components/PageContainer';
import ModalHeader from '../../components/modalHeader';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {SendMoneyToURPayProcessEnterDetails} from './sendMoneyToURPayProcessEnterDetails';
import {SendMoneyToURPayIVRWrapper} from './sendMoneyToURPayIVRWrapper';

import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {DirectTopUPSlider} from '../parentControlDashboard/directTopUPSlider';
import type {FamilyMemberType} from '../../api/family.types';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type FlowDetailsType = {
  mobile?: string,
  formattedMobile?: string,
  name?: string,
  userId?: string,
  userImg?: string,
  isURPay?: boolean,
  IVROpen?: any,
  backendName?: string,
  reason?: string,
  reasonCode?: string,
  note?: string,
  amount?: number,
  txnAmt?: number,
  vatAmt?: number,
  feeAmt?: number,
  total?: number,
  txnId?: string,
  otpRef?: string,
  close?: () => {},
};

export type SendMoneyToURPayContextType = {
  flowDetails: FlowDetailsType,
  setActiveStep: (step: number) => void,
  setFlowDetails(Data?: FlowDetailsType): void,
  close: () => {},
};
type Props = {
  route: {
    params: {
      contact: {},
      initialStep: number,
    },
  },
  // TODO check these props
  width: number,
  isURPay?: boolean,
  userImg: string,
  name?: string,
  mobile?: string,
  initialStep: number,
  requireNameFromContact: boolean,
  IVROpen?: any,
};

export const SendMoneyToURPayProcess = React.memo(
  (props: Props): React.Node => {
    const {AppStylesV2} = useTheme();
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const [memberAccount, setMemberAccount] = React.useState<
      FamilyMemberType | undefined,
    >(undefined);
    const [activeStep, setActiveStep] = React.useState(
      props.route.params.initialStep
    );
    const [flowDetails, setFlowDetails] = React.useState({
      isURPay: props.route.params.contact.isURPay,
      name: props.route.params.contact.fullName,
      mobile: props.route.params.contact.mobile,
      formattedMobile: '0' + props.route.params.contact.mobile?.substring(4),
      IVROpen: props.IVROpen,
      userImg: props.route.params.contact.userImg,
      // TODO: check this ??
      requireNameFromContact:
        props?.requireNameFromContact !== undefined
          ? props.requireNameFromContact
          : false,
    });
    const topUpRefSlider = React.useRef<{
      open: (direction: string) => void,
    } | null>(null);
    const {t} = useTranslation();

    React.useEffect(() => {
      dispatch(SetIsTabsShowing(false));
      return () => {
        if (navigation.getState()?.routes[0]?.name !== 'morenav') {
          dispatch(SetIsTabsShowing(true));
        }
      };
    }, []);
    const setUserDetails = (userDetails: SendMoneyToURPayContextType) => {
      setFlowDetails({...flowDetails, ...userDetails});
    };

    const userMobile = useSelector(getUserMobile);

    const updateStep = (nextStep: number) => {
      setActiveStep(nextStep);
    };

    const getTitle = () => {
      switch (activeStep) {
        case 0:
          return t('sendMoney.enterMobileNumber');
        case 1:
          return t('sendMoney.enterAmount');
        case 2:
          return t('sendMoney.transferDetails');
        case 3:
          return t('sendMoney.confirmation');
        case 4:
          return t('authentication.verificationCode');
        default:
          return '';
          break;
      }
    };

    const getSubTitle = () => {
      let mobileNum = userMobile;
      switch (activeStep) {
        case 0:
          return t('sendMoney.messages.enterMobileNumberMsg');
        case 2:
          return t('sendMoney.transferDetailsDesc');
        case 3:
          return t('sendMoney.messages.confirmTransfer');
        case 4:
          return (
            t('authentication.messages.3') +
            ' 05XXXX' +
            mobileNum.substr(mobileNum.length - 4)
          );

        default:
          return '';
      }
    };
    const handleBack = () => {
      if (
        (activeStep === 1 && props.route.params.initialStep === 1) ||
        (activeStep === 0 && props.route.params.initialStep === 0)
      ) {
        close();
      } else {
        setActiveStep(activeStep - 1);
      }
    };

    const close = () => {
      navigation?.goBack();
    };

    const onSubmitMobileNumber = React.useCallback(
      (result: FamilyMemberType | undefined) => {
        setMemberAccount(result);
        if (result) {
          topUpRefSlider?.current?.open('top');
        }
      },
      []
    );

    return (
      <View
        {...getTestId('View.12bf76d0-fa6d-4130-a43c-2612e02e5866')}
        style={{flex: 1, backgroundColor: AppStylesV2.background_light}}>
        <ModalHeader
          {...getTestId('ModalHeader.951702ad-5fc5-4bb7-a8aa-917116eadbd1')}
          onClose={close}
          title={getTitle()}
          subTitle={getSubTitle()}
          withBack={
            activeStep !== props.route.params.initialStep && activeStep <= 4
          }
          backAction={handleBack}
          style={{marginHorizontal: 20}}
        />
        <PageContainer
          {...getTestId('PageContainer.7ce158b5-8960-48c3-a061-e645136c89b2')}
          withBottomPadding={true}
          withPadding={false}
          withScroll={true}
          style={{flex: 1}}>
          <DirectTopUPSlider
            {...getTestId(
              'DirectTopUPSlider.4773cd30-7642-40b2-a3d5-d78ef444c92d'
            )}
            refreshAction={() => null}
            member={memberAccount}
            ref={topUpRefSlider}
          />
          {/*// TODO check this*/}
          <View
            {...getTestId('View.9a557b77-ffbe-46bd-ac70-7089d92aa15e')}
            style={{flex: activeStep === 3 ? 0 : 1}}>
            <MultiStepFlow
              {...getTestId(
                'MultiStepFlow.34113862-2404-423c-ae9d-00ef76a2c80d'
              )}
              activeStep={activeStep}
              keepComponentIndex={[0, 1, 2]}
              states={{
                flowDetails: flowDetails,
                setFlowDetails: setUserDetails,
                setActiveStep: updateStep,
                close: close,
              }}>
              <SendMoneyToURPayProcessMobileForm
                {...getTestId(
                  'SendMoneyToURPayProcessMobileForm.2161d928-f482-4966-8ec3-f160499fe33c'
                )}
                onSubmit={onSubmitMobileNumber}
              />
              <SendMoneyToURPayProcessEnterAmount
                {...getTestId(
                  'SendMoneyToURPayProcessEnterAmount.498450d6-e88e-4caf-b152-f78d0cf60ffd'
                )}
              />
              <SendMoneyToURPayProcessEnterDetails
                {...getTestId(
                  'SendMoneyToURPayProcessEnterDetails.3f6f1932-c827-4513-892c-cd711bf95372'
                )}
              />
              <SendMoneyToURPayProcessConfirmation
                {...getTestId(
                  'SendMoneyToURPayProcessConfirmation.2c4e7b8d-afbe-45c9-bf0a-03c334882a0a'
                )}
              />
              <SendMoneyToURPayOTP
                {...getTestId(
                  'SendMoneyToURPayOTP.99a1b684-7191-4c65-aae7-51bda8d95ae4'
                )}
              />
              <SendMoneyToURPayIVRWrapper
                {...getTestId(
                  'SendMoneyToURPayIVRWrapper.a2226c40-f9a8-4104-9d70-618833c937e6'
                )}
              />
              <SendMoneyToURPayProcessSuccess
                {...getTestId(
                  'SendMoneyToURPayProcessSuccess.9e0287a6-d3d1-4bcd-9b47-0e759ae55cd7'
                )}
              />
            </MultiStepFlow>
          </View>
        </PageContainer>
      </View>
    );
  }
);
