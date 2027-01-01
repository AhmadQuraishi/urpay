// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {StatusBar, StyleSheet, Dimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import OTP from '../../../../components/OTPV2';
import {Loader} from '../../../../components/Loader';
import {AppHeader} from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import {HeaderWithSteps} from '../../../../components/HeaderWithSteps';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {getLoginProcessStatus} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onSubmit: (value: string) => void | Promise<void>,
  resendOtp: () => void | Promise<void>,
  showBackButton?: boolean,
  onPressBack?: () => void,
};

export const OtpVerification = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const loginProcessStatues = useSelector(getLoginProcessStatus);
  const lastFourDigit = loginProcessStatues.mobile?.substring(
    loginProcessStatues.mobile?.length - 4
  );

  const state =
    React.useContext<FamilyWalletAutoTopupContext>(MultiStepFlowContext);

  const {
    submitting,
    setSubmitting,
    forceResend,
    setForceResend,
    setActiveStep,
    activeStep,
  } = state;

  const leftIcon = {
    icon: 'ArrowLeft',
    action: () =>
      props.onPressBack ? props.onPressBack() : setActiveStep(activeStep - 1),
    size: 16,
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.f62a73ed-609a-4269-9fd7-62eec1c7980e')}
      withPadding={false}
      withScroll={true}
      withBottomPadding={false}
      style={styles.container}>
      <AppHeader
        headerText={t('VerificationCode.Header')}
        leftIcon={leftIcon}
        rightIcon={
          props.showBackButton
            ? undefined
            : [
                {
                  icon: 'Cancel',
                  action: () => setActiveStep(activeStep - 1),
                },
              ]
        }
      />
      <PageContainer
        {...getTestId('PageContainer.f23ba92d-c107-4280-a7dc-8cf6d8956467')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}>
        <HeaderWithSteps
          {...getTestId('HeaderWithSteps.2cfbfe79-afda-4902-87b8-277324f71fdf')}
          title={t('VerificationCode.Title')}
          subTitle={
            t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigit
          }
          containerStyle={{alignItems: 'center'}}
          subTitleAlignment="center"
        />
        <OTP
          {...getTestId('OTP.7e4c3c6d-98e1-4569-9312-d18d50d72355')}
          setForceResend={setForceResend}
          forceResend={forceResend}
          resendAction={props.resendOtp}
          onSubmit={props.onSubmit}
        />
      </PageContainer>
      <Loader
        {...getTestId('Loader.bd51adc6-31f6-4a8c-ab98-e1fd52be14fc')}
        visible={submitting}
      />
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: Dimensions.get('window').height,
      backgroundColor: AppStylesV2.background_default,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
  });
