// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import OTP from '../../components/OTP';
import {useTranslation} from 'react-i18next';
import {Button_Icon} from '../../components/Button.Icon';
import type {SendMoneyToURPayContextType} from './sendMoneyToURPayProcess';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import API from '../../api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';

import moment from 'moment';
import type {SattleGroupExpenssSliderType} from './sattleGroupExpenssSlider';
import {Loader} from '../../components/Loader';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onSuccess: () => void,
  otpRef: {current: string},
  amount: string,
  dateTime: string,
};
export const SettleExpenseOtp = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext: SattleGroupExpenssSliderType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);
  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);
  const customerMobile = userMobile;
  const lastFourDigit = customerMobile.substr(customerMobile.length - 4);
  React.useEffect(() => {}, []);
  const goBack = () => {
    multiStepContext?.activeStepSetter(1);
  };
  const submitOTP = async (otp: string) => {
    setIsSubmitting(true);
    // verify otp
    const dateFormat = moment(new Date())
      .format('YYYY-MM-DD hh:mm:ss')
      .toString();
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: props.otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.SPLIT_WISE,
        params: {
          // ...params,
          sourceWalletNumber: userWallets[0].id,
          AMOUNT: props.amount,
          DATE_TIME: props.dateTime,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

        setIsSubmitting(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});

      props.onSuccess();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setIsSubmitting(false);
      return Promise.reject();
    }
    setIsSubmitting(false);
  };
  const resendOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        otpRef: props.otpRef.current,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      props.otpRef.current = response.body.reference;
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  return (
    <View
      {...getTestId('View.bad21f60-91c6-43c4-8d0a-2a677864ed3c')}
      style={{flex: 1}}>
      <Button_Icon
        style={{position: 'absolute', left: 6, top: 10}}
        icon={'Back'}
        color={AppStylesV2.secondary_yellow}
        size={20}
        onPress={goBack}
      />
      <OTP
        {...getTestId('OTP.54017f63-4a1a-442c-8eff-3528f856fe3f')}
        autoFocus={true}
        submitting={isSubmitting}
        onSubmit={submitOTP}
        resendAction={resendOTP}
        title={t('authentication.verificationCode')}
        message={t('authentication.messages.3') + ' 05XXXX' + lastFourDigit}
        forceResend={forceResend}
        setForceResend={setForceResend}
        close={() => {}}
        isPage={false}
      />
      <Loader
        {...getTestId('Loader.4fa8175b-003c-4e96-a7e2-fed14dbd21b5')}
        visible={isSubmitting}
      />
    </View>
  );
};
