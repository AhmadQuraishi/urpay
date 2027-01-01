// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import {useNavigation, useRoute} from '@react-navigation/core';
import _ from 'lodash';
import moment from 'moment';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getFamilyMembers} from 'urpay/redux/redux.selectors';

import {Loader} from '../../../components/Loader';
import {MultiStepFlow} from '../../../components/MultiStepFlow/multiStepFlow';

import type {AutoTopupData} from '../../parentControlDashboard/autoTopup/autoTopupModal';
import {useOTP} from '../../parentControlDashboard/autoTopup/hooks/useOTP';
import {useTopupCreate} from '../../parentControlDashboard/autoTopup/hooks/useTopupCreate';
import {useTopupUpdate} from '../../parentControlDashboard/autoTopup/hooks/useTopupUpdate';
import {useTopupValidate} from '../../parentControlDashboard/autoTopup/hooks/useTopupValidate';
import {useAutoTopupAmountValidate} from '../Hooks/useAutoTopupAmountValidate';
import {useAutoTopupMonthlyData} from '../Hooks/useAutoTopupMonthlyData';
import {AddMoney} from './components/AddMoney';
import {AutoTopupOverview} from './components/AutoTopupOverview';
import {AutoTopupActionModal} from './components/AutoTopupOverview/components/AutoTopupActionModal';
import {AutoTopupSuccess} from './components/AutoTopupSuccess';
import {Confirmation} from './components/Confirmation';
import {EnterSchedule} from './components/EnterSchedule';
import {ExistenceAutoTopup} from './components/ExistenceAutoTopup';
import {OtpVerification} from './components/OtpVerification';
import {
  frequencyMapping,
  initSchedule,
  scheduleMapping,
  timeSlotMapping,
} from './mapping';
import type {FamilyWalletAutoTopupContext} from './types';
import {useCheckFamily} from 'src/hooks/useCheckFamily';

const generateNewDate = () =>
  moment().locale('en').format('YYYY-MM-DD hh:mm:ss').toString();

export const FamilyWalletAutoTopup = (): React.Node => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const route = useRoute();
  const {validateAmount} = useAutoTopupAmountValidate(
    t('FamilyWCreatTopup.ErrorMsg1'),
    'VALUE'
  );
  const familyMembers = useSelector(getFamilyMembers);

  /* Auto topup hooks */
  const {updateAutoTopupLoading, updateAutoTopup} = useTopupUpdate();
  const {createAutoTopupLoading, createAutoTopup} = useTopupCreate();
  const {loading, validateOTP, resendOTP, generateOTP} = useOTP();
  const {validateTopup, validateTopupLoading} = useTopupValidate();
  const {checkFamily} = useCheckFamily();

  /* refs */
  const modalRef = React.useRef<ModalProps>(null);
  const statusModalRef = React.useRef<ModalProps>(null);
  const currentTime = React.useRef<string>(
    moment(new Date()).locale('en').format('YYYY-MM-DD hh:mm:ss').toString()
  );

  const [autoTopupResult, setAutoTopupResult] = React.useState<
    CreateAutoTopupResType['body']?.['familyAutoTopupConfigCreateResponses'],
  >([]);
  const [amount, setAmount] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);
  const [buttonPressed, setButtonPressed] =
    React.useState<ButtonPressedType>('MONEY');

  /* Add schedule steps */
  const [schedule, setSchedule] = React.useState(initSchedule);
  const [selectedKids, setSelectedKids] = React.useState<string[]>([]);

  const dispatch = useDispatch();

  const {id} = (route.params: {id: string});
  const {frequency, recurringDate, recurringDay, time} = schedule;

  const currentKid = _.find(familyMembers, ['consumerId', id]);

  const autoTopupMonthDays = useAutoTopupMonthlyData();

  React.useEffect(() => {
    setSelectedKids([currentKid.consumerId]);
  }, [currentKid.consumerId]);

  const doesAutoTopupExist = React.useMemo(
    () => !!currentKid.wallets[0].autoTopupDetails,
    [currentKid.wallets[0].autoTopupDetails]
  );

  const onValidateAmount = React.useCallback((value: string) => {
    const response = validateAmount(parseFloat(value));
    if (response) {
      setAmount(value);
      setActiveStep((step) => step + 1);
    }
  }, []);

  const topupsData = React.useMemo(
    () => currentKid?.wallets[0]?.autoTopupDetails,
    [currentKid?.wallets[0]?.autoTopupDetails]
  );

  React.useEffect(() => {
    if (topupsData) {
      const data = {
        time: timeSlotMapping[topupsData.timeSlot],
        frequency: frequencyMapping[topupsData.frequency],
        recurringDay: '',
        recurringDate: '',
      };

      if (topupsData.frequency === 'WEEKLY') {
        data.recurringDay = topupsData.day.toString();
        data.recurringDate = '';
      } else if (topupsData.frequency === 'MONTHLY') {
        data.recurringDate = topupsData.day.toString();
        data.recurringDay = '';
      }
      setSchedule((item) => ({...item, ...data}));
      setAmount(topupsData?.amount?.value.toFixed(2));
    }
  }, [
    topupsData,
    topupsData?.timeSlot,
    topupsData?.frequency,
    topupsData?.day,
    topupsData?.amount?.value,
  ]);

  const generateOtp = async () => {
    const dateTime = generateNewDate();
    currentTime.current = dateTime;
    const response = await generateOTP(amount, dateTime);
    if (response) {
      setActiveStep((step) => step + 1);
    }
  };

  const onResendOtp = async () => {
    const dateTime = generateNewDate();
    currentTime.current = dateTime;
    await resendOTP(amount, dateTime);
  };

  const onSubmitOtp = async (otp: string) => {
    try {
      const validOTP = await validateOTP(otp, amount, currentTime.current);

      if (validOTP) {
        if (doesAutoTopupExist) {
          await editTopup();
        } else {
          await createTopup();
        }
      }
    } catch (e) {
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const editTopup = async () => {
    if (!schedule.frequency || !schedule.time) {
      return;
    }
    const response = await updateAutoTopup({
      id: topupsData.id,
      amount: amount,
      durationValue:
        schedule.frequency === '2'
          ? schedule.recurringDay
          : schedule.recurringDate,
      durationType: scheduleMapping[schedule.frequency].frequency,
      timeSlot: scheduleMapping[schedule.time].time,
      status: topupsData.status,
    });
    if (response) {
      setActiveStep((step) => step + 1);
    }
  };

  const createTopup = async () => {
    const data = {
      amount: Number(amount),
      durationType: scheduleMapping[frequency].frequency,
      durationValue: frequency === '2' ? recurringDay : recurringDate,
      member: currentKid,
      otherMembers: familyMembers.filter(({consumerId}) =>
        selectedKids
          .filter((value) => value !== currentKid.consumerId)
          .includes(consumerId)
      ),
      timeSlot: scheduleMapping[time].time,
    };
    const response = await createAutoTopup(data);
    setAutoTopupResult(response || []);
    if (response) {
      setActiveStep((step) => step + 1);
    }
  };

  const closeModal = () => modalRef.current?.close();

  const openStatusModal = () => statusModalRef.current?.open();
  const closeStatusModal = () => statusModalRef.current?.close();

  const onStatusChange = async (value: boolean) => {
    if (!value) {
      openStatusModal();
      return;
    }
    if (!topupsData) {
      return;
    }

    setSubmitting(true);
    const response = await updateAutoTopup({
      id: topupsData.id,
      amount,
      durationValue: topupsData.day?.toString(),
      durationType: topupsData.frequency,
      timeSlot: topupsData.timeSlot,
      status: value ? 'ACTIVE' : 'DISABLED',
    });
    if (response) {
      await checkFamily();
      if (value) {
        dispatch(SetToast(t('FamilyWEnabled.SuccessMsg'), 'success'));
      } else {
        dispatch(SetToast(t('FamilyWDisable.SuccessMsg'), 'success'));
      }
      closeStatusModal();
    }
    setSubmitting(false);
  };

  const onDisableAutoTopup = async () => {
    if (!topupsData) {
      return;
    }
    setSubmitting(true);
    const response = await updateAutoTopup({
      id: topupsData.id,
      status: 'DISABLED',
    });
    await checkFamily();

    if (response) {
      dispatch(SetToast(t('FamilyWDisable.SuccessMsg'), 'success'));
      closeStatusModal();
    }
    setSubmitting(false);
  };

  const onEnableAutoTopup = async () => {
    if (!topupsData) {
      return;
    }
    try {
      setSubmitting(true);
      const response = await updateAutoTopup({
        id: topupsData.id,
        amount,
        durationValue: topupsData.day?.toString(),
        durationType: topupsData.frequency,
        timeSlot: topupsData.timeSlot,
        status: 'ACTIVE',
      });
      await checkFamily();

      if (response) {
        dispatch(SetToast(t('FamilyWEnabled.SuccessMsg'), 'success'));
        closeStatusModal();
        setActiveStep((step) => step + 1);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const onEditSchedule = (
    value: string,
    type: FamilyWalletAutoTopupContext['buttonPressed']
  ) => {
    switch (type) {
      case 'FREQUENCY':
        setSchedule((item) => ({...item, frequency: value}));
        break;
      case 'TIME':
        setSchedule((item) => ({...item, time: value}));
        break;
      case 'RECURRING_DAY':
        setSchedule((item) => ({...item, recurringDay: value}));
        break;
      case 'RECURRING_DATE':
        setSchedule((item) => ({...item, recurringDate: value}));
        break;
      default:
        break;
    }
    setActiveStep((step) => step + 1);
  };

  const states = {
    activeStep,
    setActiveStep,
    amount,
    setAmount,
    submitting: loading || submitting,
    setSubmitting,
    currentKid,
    forceResend,
    setForceResend,
    selectedKids,
    setSelectedKids,
    schedule,
    setSchedule,
    topupsData,
    buttonPressed,
    setButtonPressed,
    doesAutoTopupExist,
    autoTopupResult,
    autoTopupMonthDays,
  };

  const onConfirmation = async () => {
    const data: AutoTopupData = {
      amount: Number(amount),
      durationType: scheduleMapping[frequency].frequency,
      durationValue: frequency === '2' ? recurringDay : recurringDate,
      member: currentKid,
      otherMembers: familyMembers.filter(({consumerId}) =>
        selectedKids
          .filter((value) => value !== currentKid.consumerId)
          .includes(consumerId)
      ),
      timeSlot: scheduleMapping[time].time,
    };
    if (doesAutoTopupExist) {
      data.id = topupsData.id;
    }
    const response = await validateTopup(data);
    if (response) {
      if (doesAutoTopupExist) {
        if (response.every(({statusCode}) => statusCode !== 'E430212')) {
          dispatch(SetToast(t('FamilyWCreatTopup.ErrorMsg3'), 'danger'));
          return;
        }
        await editTopup();
      } else {
        await generateOtp();
      }
    }
  };

  const isTopupActive = React.useMemo(
    () => topupsData?.status === 'ACTIVE',
    [topupsData?.status]
  );

  const onButtonPress = (
    value: FamilyWalletAutoTopupContext['buttonPressed']
  ) => {
    setButtonPressed(value);
    if (isTopupActive) {
      setActiveStep(activeStep + 1);
    } else {
      openStatusModal();
    }
  };

  return (
    <React.Fragment>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.05a8d5a2-7370-4d84-948f-65cd37f5534d')}
        activeStep={activeStep}
        states={states}>
        {doesAutoTopupExist ? (
          <AutoTopupOverview
            {...getTestId(
              'AutoTopupOverview.69969323-a1ea-43e0-84b7-6291121d054c'
            )}
            onStatusChange={onStatusChange}
            onButtonPress={onButtonPress}
          />
        ) : (
          <AddMoney
            {...getTestId('AddMoney.ff6d3aaa-7389-488a-b680-5b91cb4263b5')}
            onSubmit={onValidateAmount}
          />
        )}
        {doesAutoTopupExist ? (
          <ExistenceAutoTopup
            {...getTestId(
              'ExistenceAutoTopup.f052cc10-b078-48cb-bc23-250b36afb56d'
            )}
            buttonPressed={buttonPressed}
            onEditSchedule={onEditSchedule}
            onValidateAmount={onValidateAmount}
          />
        ) : (
          <EnterSchedule
            {...getTestId('EnterSchedule.5737c2e6-239a-443f-aa7b-2cb8a1211a33')}
          />
        )}
        <Confirmation
          {...getTestId('Confirmation.0bad9ef7-9b65-4443-baaa-9e9a92ec1dee')}
          onSubmit={onConfirmation}
        />
        {doesAutoTopupExist ? (
          <AutoTopupSuccess
            {...getTestId(
              'AutoTopupSuccess.637b3446-86f3-4551-8299-c127564f9356'
            )}
          />
        ) : (
          <OtpVerification
            {...getTestId(
              'OtpVerification.b46e707e-9d73-477e-a20c-9716aa505bf0'
            )}
            onSubmit={onSubmitOtp}
            resendOtp={onResendOtp}
            showBackButton
          />
        )}
        {doesAutoTopupExist ? null : (
          <AutoTopupSuccess
            {...getTestId(
              'AutoTopupSuccess.4880ae3c-ee02-4d74-9e7b-48d743f2ec7c'
            )}
          />
        )}
      </MultiStepFlow>
      <AutoTopupActionModal
        {...getTestId(
          'AutoTopupActionModal.27d3ffd5-207a-47d2-b633-ab76873224cf'
        )}
        onSecondaryButtonPress={
          isTopupActive ? onDisableAutoTopup : onEnableAutoTopup
        }
        ref={statusModalRef}
        disablePrimaryButton={updateAutoTopupLoading}
        disableSecondaryButton={updateAutoTopupLoading}
        title={t(
          isTopupActive ? 'FamilyW.Disable.Title' : 'FamilyW.EnableOpti.Title'
        )}
        subTitle={t(
          isTopupActive ? 'FamilyW.Disable.Des' : 'FamilyW.EnableOpti.Des'
        )}
        primaryButtonLabel={t('MaybeLater.Button')}
        secondaryButtonLabel={t(
          isTopupActive ? 'DisableAutoTopup.Button' : 'EnableAutoTopup.Button'
        )}
      />
      <Loader
        {...getTestId('Loader.a181741e-1836-49dd-b562-5330e751cf56')}
        visible={
          validateTopupLoading ||
          updateAutoTopupLoading ||
          loading ||
          createAutoTopupLoading ||
          submitting
        }
      />
    </React.Fragment>
  );
};
