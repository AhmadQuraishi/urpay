// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Keyboard} from 'react-native';
import {useNavigation, useRoute, StackActions} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import type {FamilyMemberType} from '../../../api/family.types';
import {Util} from 'urpay/utils';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import moment from 'moment';

import {SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
import {
  getFamilyMembers,
  getLoginProcessStatus,
  getUserAvailableBalance,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {MultiStepFlow} from 'urpay/components';
import {AddMoney} from './components/AddMoney';
import {Confirmation} from './components/Confirmation';
import {OtpVerification} from './components/OtpVerification';
import {AddMoneySuccess} from './components/AddMoneySuccess';
import {IvrCall} from './components/IvrCall';
import InsufficientBalanceModal from '../../../components/InsufficientBalanceModal';
import {useTheme} from 'src/Theme/useTheme';

type Item = {
  item: FamilyMemberType,
};

type ModalProps = {
  open: () => void,
  close: () => void,
} | null;

const amounts = ['50', '100', '200', '300'];

export const FamilyWalletAddMoney = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const route = useRoute();
  const userWallets = useSelector(getUserWallets);
  const loginProcessStatues = useSelector(getLoginProcessStatus);
  const familyMembers = useSelector(getFamilyMembers);
  const userAvailableBalance = useSelector(getUserAvailableBalance);

  const modalRef = React.useRef<ModalProps>(null);
  const unFreezeRef = React.useRef<ModalProps>(null);
  const [switchDisabled, setSwitchDisabled] = React.useState(false);
  const [money, setMoney] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);
  const [total, setTotal] = React.useState(0);
  const [currentTime, setCurrentTime] = React.useState(
    moment(new Date()).locale('en').format('YYYY-MM-DD hh:mm:ss').toString()
  );

  const dispatch = useDispatch();

  const {id} = route.params;

  const currentKid = _.find(familyMembers, ['consumerId', id]);

  const rightIcon = {
    icon: 'Cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
    fill: AppStylesV2.primary,
    size: 28,
    padding: 2,
  };

  const onChangeText = (val: string) => {
    const text = Util.Functions.ConvertDigitsToArabic(val.replace(/٫/g, '.'));
    if (
      text.split('.').length > 2 ||
      text.split('-').length > 1 ||
      text.split(',').length > 1
    ) {
      return; // Ignore the input
    }
    if (text?.split('.')?.[1]?.length > 2) {
      return;
    }
    setMoney(text);
  };

  const isValidAmount = React.useMemo(() => {
    if (
      money?.split('.')?.[1]?.length === 0 ||
      money?.split('-')?.[1]?.length === 0 ||
      money?.split(',')?.[1]?.length === 0
    ) {
      return false;
    }
    return true;
  }, [money]);

  const onFamilyTopupValidate = React.useCallback(async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Family.familyTopupValidate({
        value: Number(money),
        currency: 'SAR',
        familyHeadWalletNumber: userWallets[0].id,
        familyMemberWalletNumber: currentKid.wallets[0].walletNumber,
        transactionRequestType: 'FAMILY_TOPUP',
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }

      setTotal(
        Number(money) +
          Number(response?.fees[0]?.feeAmount.value) +
          Number(response?.fees[0]?.vatAmount.value)
      );

      setMoney(Util.Functions.MoneyFormat(Number(money)));

      setActiveStep(1);
      setSubmitting(false);
    } catch (e) {
      setSubmitting(false);
      if (e.errorCode === 'E430025') {
        Keyboard.dismiss();
        openModal();
        return;
      }
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    }
  }, [money, userWallets[0].id]);

  const generateOtp = async () => {
    setSubmitting(true);
    const value = moment(new Date())
      .locale('en')
      .format('YYYY-MM-DD hh:mm:ss')
      .toString();

    setCurrentTime(value);

    try {
      const otpPurpose =
        Util.Constants.OTP_GENERATION_PURPOSE.PARENT_DIRECT_TOPUP;
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: loginProcessStatues.mobile,
        purpose: otpPurpose,
        params: {
          sourceWalletNumber: userWallets[0].id,
          AMOUNT: total.toString(),
          DATE_TIME: value,
        },
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else {
        API.setHeaderData({otpToken: response.body.OTPToken});
        dispatch(
          SetLoginProcessDataAction({
            otpRef: response.body.OTPReference,
            otpToken: response.body.OTPToken,
          })
        );
        setActiveStep((step) => step + 1);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
    } finally {
      setSubmitting(false);
    }
  };

  const createTopup = async () => {
    try {
      const response = await API.API_Calls.Family.familyTopupExecute({
        value: Number(money.replace(/,/g, '')),
        currency: 'SAR',
        familyHeadWalletNumber: userWallets[0].id,
        familyMemberWalletNumber: currentKid.wallets[0].walletNumber,
      });
      if (response.withError === true) {
        if (response.errorCode === 'E430191') {
          setActiveStep(4);
          return;
        }
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }

      setActiveStep(3);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    }
  };

  const onSubmitOtp = async (OTP: string) => {
    try {
      setSubmitting(true);
      const otpPurpose =
        Util.Constants.OTP_GENERATION_PURPOSE.PARENT_DIRECT_TOPUP;
      const response = await API.API_Calls.Authentication.validateOTP({
        purpose: otpPurpose,
        mobileNumber: loginProcessStatues.mobile,
        otp: OTP,
        otpRef: loginProcessStatues.otpRef,
        otpToken: loginProcessStatues.otpToken,
        params: {
          sourceWalletNumber: userWallets[0].id,
          AMOUNT: total.toString(),
          DATE_TIME: currentTime,
        },
      });
      if (response.withError === true) {
        if (response.errorCode === 'E430057') {
          setForceResend(true);
          dispatch(SetToast(t('authentication.messages.16'), 'success'));
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } else {
        API.setHeaderData({otpToken: response.body.otpToken});
        dispatch(SetLoginProcessDataAction({otp: OTP}));
        await createTopup();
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

  const closeModal = () => modalRef.current?.close();
  const openModal = () => modalRef.current?.open();

  const onAddMoney = () => {
    closeModal();
    navigation.navigate('TopUpRoutes');
  };

  return (
    <React.Fragment>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.44e5e130-35b2-4f46-8e7d-3347a5637ff8')}
        activeStep={activeStep}
        states={{
          activeStep,
          setActiveStep,
          money,
          setMoney,
          total,
          setTotal,
          submitting,
          setSubmitting,
          currentKid,
          forceResend,
          setForceResend,
          currentTime,
          setCurrentTime,
        }}>
        <AddMoney
          {...getTestId('AddMoney.8ec0daf8-b3b4-4f77-a40e-a7e8d87dc1ac')}
          onSubmit={onFamilyTopupValidate}
        />
        <Confirmation
          {...getTestId('Confirmation.497ac8a2-0fed-44d7-bd84-4cd0ac6f74f0')}
          onSubmit={generateOtp}
        />
        <OtpVerification
          {...getTestId('OtpVerification.1e407224-5a8b-43b2-815a-a0796d876596')}
          onSubmit={onSubmitOtp}
        />
        <AddMoneySuccess
          {...getTestId('AddMoneySuccess.90b46655-8068-4b81-972b-f5828b133f50')}
        />
        <IvrCall
          {...getTestId('IvrCall.e1873495-a543-4af6-a435-014018217523')}
        />
      </MultiStepFlow>
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.cb6428ae-06ce-4bcb-b26a-d5afccfe9287'
        )}
        modalRef={modalRef}
        maxHeight={470}
        title={t('FamilyWallets.NoBalance.Title')}
        onPressEditAmount={closeModal}
        onPressAddMoney={onAddMoney}
      />
    </React.Fragment>
  );
};
