// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {StatusBar, StyleSheet, Dimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';

import {Util} from 'urpay/utils';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import {MultiStepFlowContext} from 'urpay/components';
import {
  getMobile,
  getOtpRef,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import PageContainer from '../../../../components/PageContainer';
import {HeaderWithSteps} from '../../../../components/HeaderWithSteps';
import {Loader} from '../../../../components/Loader';
import OTP from '../../../../components/OTPV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onSubmit: (value: string) => void | Promise<void>,
};

export const OtpVerification = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);
  const navigation = useNavigation();
  const loginOtpRef = useSelector(getOtpRef);
  const loginMobile = useSelector(getMobile);

  const lastFourDigit = loginMobile?.substring(loginMobile?.length - 4);

  const state =
    React.useContext<FamilyWalletAddMoneyContext>(MultiStepFlowContext);

  const {
    submitting,
    setSubmitting,
    total,
    forceResend,
    setForceResend,
    currentTime,
  } = state;

  const resendAction = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        otpRef: loginOtpRef,
        mobileNumber: loginMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_DIRECT_TOPUP,
        params: {
          sourceWalletNumber: userWallets[0].id,
          AMOUNT: total.toString(),
          DATE_TIME: currentTime,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.49486956-805f-4a40-a141-f4418792264c')}
      withPadding={false}
      withScroll={true}
      withBottomPadding={false}
      style={styles.container}>
      <AppHeader
        headerText={t('authentication.verificationCode')}
        rightIcon={[
          {
            icon: 'Cancel',
            action: navigation.goBack,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.25b682fc-24c5-48fb-9910-fa9a7a88bfbf')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}>
        <HeaderWithSteps
          {...getTestId('HeaderWithSteps.ccba051e-1447-45ee-a37f-6f3e833d4ae2')}
          title={t('authentication.verificationCode')}
          subTitle={
            t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigit
          }
          containerStyle={{alignItems: 'center'}}
          subTitleAlignment="center"
        />
        <OTP
          {...getTestId('OTP.6a3b379a-7149-418c-9951-026d4f915e90')}
          setForceResend={setForceResend}
          forceResend={forceResend}
          resendAction={resendAction}
          onSubmit={props.onSubmit}
        />
      </PageContainer>
      <Loader
        {...getTestId('Loader.0d5be36a-5bc9-49eb-a0c7-fd41167d41da')}
        visible={submitting}
      />
    </PageContainer>
  );
};

const style = (AppStylesV2) => {
  return StyleSheet.create({
    container: {
      height: Dimensions.get('window').height,
      backgroundColor: AppStylesV2.background_default,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
  });
};
