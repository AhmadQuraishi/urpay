
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import type {SattleGroupExpenssSliderType} from '../groups/sattleGroupExpenssSlider';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {useDispatch, useSelector} from 'react-redux';

import moment from 'moment';
import API from '../../api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {View} from 'react-native';
import {Button_Icon} from '../../components/Button.Icon';
import OTP from '../../components/OTP';
import type {DirectTopUPSliderContext} from './directTopUPSlider';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';

export const DirectTOpUPOtp = (props: Props) => {

  const {AppStylesV2} = useTheme()
  const {t} = useTranslation();
  const multiStepContext: DirectTopUPSliderContext =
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
    // v;
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: props.otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_DIRECT_TOPUP,
        params: {
          // ...params,
          sourceWalletNumber: userWallets[0].id,
          AMOUNT: props.amount.current.total.toString(),
          DATE_TIME: props.dateTime.current,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

        setIsSubmitting(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});

      multiStepContext.execute();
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
{...getTestId('View.c05e34ed-df47-4337-ae65-6e6c8ca4db30')}
 style={{flex: 1}}>
      <Button_Icon
        style={{position: 'absolute', left: 6, top: 10}}
        icon={'Back'}
        color={AppStylesV2.secondary_yellow}
        size={20}
        onPress={goBack}
      />
      <OTP

{...getTestId('OTP.8a94c98d-8cc4-4ed1-af89-31379e433b08')}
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
    </View>
  );
};
