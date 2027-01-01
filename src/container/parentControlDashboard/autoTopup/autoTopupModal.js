//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext, useEffect, useState} from 'react';
import {Loader} from '../../../components/Loader';
import {MultiStepFlow} from '../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../../components/SliderModalV2/sliderModalV2';
import {Amount} from './modalSteps/amount';
import {modalStyle} from './style';
import Button from '../../../components/ButtonV2';
import Text from '../../../components/Text';
import {Form} from './modalSteps/form';
import {Confirmation} from './modalSteps/confirmation';
import {ThankYou} from './modalSteps/thankYou';
import {useAmountValidate} from './hooks/useAmountValidate';
import {useTopupValidate} from './hooks/useTopupValidate';
import {ParentDashboardContext} from '../index';
import {EditPreview} from './modalSteps/editPreview';
import {useOTP} from './hooks/useOTP';
import {OTPPage} from './modalSteps/otp';
import {useTopupUpdate} from './hooks/useTopupUpdate';
import {DeleteTopupModal} from './deleteTopupModal';
import moment from 'moment';
import {useDeepEffect} from './hooks/useDeepEffect';
import type {FamilyMemberType} from '../../../api/family.types';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  initialStep?: number,
  refresh?: () => {},
  onClose: () => {},
  member: any,
  onAutoTopupCreated?: () => void | Promise<void>,
  onAutoTopupDeleted?: () => void | Promise<void>,
  onAutoTopupUpdated?: () => void | Promise<void>,
};

export type AutoTopupModalContext = {
  setActiveStep: () => {},
  close: close,
  updateContextData: () => {},
  topupData: AutoTopupModalContextData,
  defaultData: AutoTopupModalContextData,
  scrollToTop: () => {},
};

export type AutoTopupModalContextData = {
  id: string,
  member: FamilyMemberType,
  amount: number,
  durationType: 'DAILY' | 'WEEKLY' | 'MONTHLY',
  durationValue: string,
  applyToAll: boolean,
  headWalletNumber: number,
  otherMembers: Array<FamilyMemberType>,
  otp: number,
  submitting: boolean,
  status: string,
  lastRunDateAndTime: string,
  modalAction: 'CREATE' | 'EDIT' | 'DELETE',
  timeSlot: 'MORNING' | 'AFTERNOON' | 'NIGHT',
};

export type UpdateAutoTopup = {
  id: string,
  amount?: number,
  durationType?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
  durationValue?: string,
  timeSlot?: 'MORNING' | 'AFTERNOON' | 'NIGHT',
  status: 'ACTIVE' | 'INACTIVE',
};

export type AutoTopupData = {
  id?: string,
  member: FamilyMemberType,
  amount: number,
  durationType: 'DAILY' | 'WEEKLY' | 'MONTHLY',
  durationValue?: string,
  otherMembers: Array<FamilyMemberType>,
  timeSlot: 'MORNING' | 'AFTERNOON' | 'NIGHT',
};

export const AutoTopupModal = React.forwardRef((props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const modalStyles = useStyle(modalStyle);
  const memberContext = useContext(ParentDashboardContext);

  const topupData =
    props.member?.topupsData ?? memberContext?.member?.topupsData;

  const defaultContextState: AutoTopupModalContextData = {
    id: topupData?.id,
    member: props.member ?? memberContext.member,
    amount: topupData?.amount?.value,
    durationType: topupData?.frequency ?? 'DAILY',
    durationValue: topupData?.day,
    applyToAll: topupData?.applyToAll ?? false,
    otherMembers: [],
    otp: null,
    submitting: false,
    status: topupData?.status,
    lastRunDateAndTime: topupData?.lastRunDateAndTime,
    modalAction: 'CREATE',
  };

  const modalRef = React.useRef();
  const deleteModalRef = React.useRef();
  const {t} = useTranslation();
  const [contextData, setContextData] = useState(defaultContextState);

  const {validateAmount} = useAmountValidate(contextData.member);
  const {validateTopupLoading, validateTopup} = useTopupValidate();
  const {updateAutoTopupLoading, updateAutoTopup} = useTopupUpdate();

  const {generateOTP} = useOTP();

  const [isEdit, setIsEdit] = useState(false);

  const [activeStep, setActiveStep] = React.useState(0);

  useEffect(() => {
    updateContextData({
      member: props.member ?? memberContext.member,
    });
  }, [memberContext?.member, props.member]);

  useDeepEffect(() => {
    setIsEdit(!!topupData?.id);
    updateContextData({
      id: topupData?.id,
      amount: topupData?.amount?.value,
      durationType: topupData?.frequency ?? 'DAILY',
      durationValue: topupData?.day,
      applyToAll: topupData?.applyToAll ?? false,
      otherMembers: [],
      otp: null,
      submitting: false,
      status: topupData?.status,
      lastRunDateAndTime: topupData?.lastRunDateAndTime,
      // modalAction: !!memberContext?.member?.topupsData?.id ? 'EDIT' : 'CREATE',
    });
  }, [memberContext?.member?.topupsData, props.member]);

  useEffect(() => {
    updateContextData({
      submitting: validateTopupLoading || updateAutoTopupLoading,
    });
  }, [validateTopupLoading || updateAutoTopupLoading]);

  //Access component open and close from the parent without any event;
  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const updateContextData = (newInfo) => {
    if (newInfo?.createResponse && props.onAutoTopupCreated) {
      props.onAutoTopupCreated();
    }
    setContextData({...contextData, ...newInfo});
  };

  const open = () => {
    setActiveStep(isEdit ? 0 : 1);
    modalRef.current.open('top');
  };

  const onClose = () => {
    setContextData(defaultContextState);

    setActiveStep(0);

    if (typeof props.refresh === 'function') {
      props.refresh();
    }

    if (typeof props.onClose === 'function') {
      props.onClose();
    }
  };

  const close = () => {
    if (typeof props.refresh === 'function') {
      props.refresh();
    }
    modalRef.current.close();
  };

  const setStep = (step: number): void => {
    setActiveStep(step);
    try {
      ref.current.scrollTop();
    } catch (e) {}
  };

  const getHeaderTitle = () => {
    switch (activeStep) {
      case 0:
        return t('family.autoTopup.editTitle');
        break;
      case 1:
        return t('family.autoTopup.enterAmount');
        break;
      case 2:
        return t('family.autoTopup.applicationTitle');
        break;
      case 3:
        return t('family.autoTopup.confirmation');
        break;
      case 4:
        return t('topUp.verificationCode');
        break;
      default:
        return '';
        break;
    }
  };

  const getHeaderMessage = () => {
    switch (activeStep) {
      case 0:
        return t('family.autoTopup.editDesc');
        break;
      case 2:
        return t('family.autoTopup.loanApplicationDesc');
        break;
      case 3:
        return t('family.autoTopup.confirmationDesc');
        break;
      case 4:
        return t('authentication.messages.32');
        break;

      default:
        return '';
    }
  };

  const handleBack = () => {
    if (activeStep === 0) {
      close();
    } else {
      setActiveStep(activeStep - 1);
    }
  };

  const footerButton = () => {
    let label = '';
    let action = () => {};
    let disabled = false;
    let loading = false;

    switch (activeStep) {
      case 0:
        label = t('general.delete');
        disabled = contextData.submitting;
        loading = contextData.submitting;
        action = async () => {
          updateContextData({
            modalAction: 'DELETE',
          });
          deleteModalRef.current.open();
        };
        break;
      case 1:
        label = t('dashboard.next');
        disabled =
          contextData.submitting || !Number.parseFloat(contextData.amount);
        loading = contextData.submitting;
        action = async () => {
          const canContinue = await validateAmount(contextData.amount);
          canContinue && setActiveStep(activeStep + 1);
        };
        break;
      case 2:
        label = t('dashboard.next');
        disabled =
          contextData.submitting ||
          !contextData.durationType ||
          (contextData.durationType !== 'DAILY' && !contextData.durationValue);
        loading = contextData.submitting;
        action = async () => {
          //Add validation
          const canContinue = await validateTopup(contextData);
          canContinue && setActiveStep(activeStep + 1);
        };
        break;
      case 3:
        label = t('general.confirm');
        disabled = contextData.submitting;
        loading = contextData.submitting;
        action = async () => {
          let canContinue = false;
          if (contextData.id) {
            canContinue = await updateAutoTopup(contextData);
            canContinue && setActiveStep(activeStep + 2);
            if (canContinue && props.onAutoTopupUpdated) {
              props.onAutoTopupUpdated();
            }
          } else {
            const dateTimeRef = moment(new Date())
              .locale('en')
              .format('YYYY-MM-DD hh:mm:ss')
              .toString();
            canContinue = await generateOTP(contextData.amount, dateTimeRef);
            updateContextData({
              otpRef: canContinue,
              otpDate: dateTimeRef,
            });
            canContinue && setActiveStep(activeStep + 1);
          }
        };
        break;
      case 4:
        return;
      case 5:
        label = t('general.done');
        disabled = contextData.submitting;
        loading = contextData.submitting;
        action = () => {
          close();
        };
        break;
    }
    return (
      <View
        {...getTestId('View.87622717-f13e-4e73-9c7c-a0889feeff5b')}
        style={modalStyles.footerButtonContainer}>
        {activeStep == 0 && (
          <Button
            type={'primary'}
            disabled={contextData.submitting}
            label={t('general.edit')}
            style={modalStyles.footerButton}
            action={() => {
              updateContextData({
                modalAction: 'EDIT',
              });
              setActiveStep(activeStep + 1);
            }}
            loading={loading}
          />
        )}
        <Button
          type={'primary'}
          disabled={disabled}
          // type={activeStep == 0 ? 'tertiary' : 'primary'}
          label={label}
          style={modalStyles.footerButton}
          action={action}
          loading={loading}
        />
      </View>
    );
  };

  const showBackOption = () => {
    if (
      activeStep === 0 ||
      (activeStep === 1 && !contextData.id) ||
      activeStep === 5
    ) {
      return false;
    }
    return true;
  };

  const scrollToTop = () => {
    return modalRef.current.scrollTop();
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.d542df92-3a4c-4b8d-bf15-6b24f1e1d3de')}
        ref={modalRef}
        snapPoint={600}
        onClose={onClose}
        biggerHeader={true}
        avoidKeyboard={true}
        footerComponent={footerButton}
        style={modalStyles.slider}
        withBack={true}
        scrollEnabled={true}
        backAction={handleBack}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.ae34250a-1fc1-4cdd-8ee4-24ab7fe61b21'
          )}
          title={getHeaderTitle()}
          icon={
            showBackOption()
              ? {
                  onPress: handleBack,
                  size: 15,
                  color: AppStylesV2.secondary_yellow,
                  name: 'Back',
                }
              : null
          }
        />

        <View
          {...getTestId('View.4b16fc12-1d7e-4a5f-aed6-a242af8e605e')}
          style={modalStyles.headerTitleContainer(activeStep)}>
          <Text
            {...getTestId('Text.d312b46e-a22f-4b25-a65e-9c37807e7725')}
            size={8}
            style={modalStyles.headerTitle}
            color={AppStylesV2.content_paragraph}>
            {getHeaderMessage()}
          </Text>
        </View>

        <MultiStepFlow
          {...getTestId('MultiStepFlow.ad888302-8757-4f6a-a200-9c73ebc65b77')}
          unmountComp={false}
          keepComponentIndex={[0]}
          activeStep={activeStep}
          states={{
            setActiveStep: setStep,
            close: close,
            updateContextData: updateContextData,
            topupData: contextData,
            scrollToTop: scrollToTop,
            refreshMembers: memberContext.refreshMembers,
            defaultData: defaultContextState,
          }}
          style={modalStyles.flow}
          animatedContainerStyle={modalStyles.flow}
          innerContainerStyle={modalStyles.flow}>
          <EditPreview
            {...getTestId('EditPreview.d2384ce4-91e9-4c01-8b10-97b192521052')}
            onAutoTopupUpdated={props.onAutoTopupUpdated}
          />

          <Amount
            {...getTestId('Amount.39c6d80c-c78c-49c9-a257-447e5e0fa9ae')}
          />

          <Form {...getTestId('Form.363c649f-0a15-44be-9a2f-31fbc261d48c')} />

          <Confirmation
            {...getTestId('Confirmation.6ac5dac4-7ad3-40ca-892a-5904f56d8311')}
          />

          <OTPPage
            {...getTestId('OTPPage.e051f37c-0b1d-4f1a-9389-3878334a24b5')}
          />

          <ThankYou
            {...getTestId('ThankYou.845ceec1-ff3c-43ff-abaa-70d9296efb25')}
          />
        </MultiStepFlow>
      </SliderModalV2>

      <DeleteTopupModal
        {...getTestId('DeleteTopupModal.ff4e82e2-e492-454e-8a45-d1d26f392913')}
        setStep={setStep}
        contextData={contextData}
        deleteModalRef={deleteModalRef}
        onAutoTopupDeleted={props.onAutoTopupDeleted}
      />

      <Loader
        {...getTestId('Loader.61961fcd-df92-4a9c-b685-35a12d9ef741')}
        visible={false}
      />
    </>
  );
});
