//@flow
import type {Node} from 'react';

import * as React from 'react';
import {Fragment, useCallback, useContext, useMemo, useState} from 'react';
import OTP from '../../../../components/OTPV2';
import {useSelector} from 'react-redux';
import {getLoginProcessStatus} from 'urpay/redux/redux.selectors';
import {useTranslation} from 'react-i18next';
import {useApplication} from '../../hooks/useApplication';
import {Loader} from '../../../../components/Loader/Loader.tsx';
import type {EmkanContext} from '../../types';
import {MultiStepFlowContextV2} from '../../../../components/MultiStepFlowV2/multiStepFlowV2';
import {useGenerateOTP} from '../../hooks/useGenerateOTP';
import {useRoute} from '@react-navigation/core';

export const OTPVerification = (): Node => {
  const loginProcessStatues = useSelector(getLoginProcessStatus);
  const lastFourDigit = loginProcessStatues.mobile?.substring(
    loginProcessStatues.mobile?.length - 4,
  );
  const [forceResend, setForceResend] = useState(false);
  const {applicationLoading, submitApplication} = useApplication();

  const {otpLoading, generateOTP} = useGenerateOTP();

  const {t} = useTranslation();
  const {params} = useRoute();

  const {declaration} = params || {};

  const {
    otpToken,
    userDeclaration,
    setRequestId,
    setActiveStep,
    setOtpToken,
    activeStep,
    steps,
  } = useContext<EmkanContext>(MultiStepFlowContextV2);

  const onSubmitOtp = useCallback(
    async (code: string) => {
      const result = await submitApplication(
        {...userDeclaration, nid: declaration?.nid},
        code,
        otpToken,
      );
      if (result) {
        setRequestId(result);
        setActiveStep((step) => step + 1);
      }
    },
    [userDeclaration, otpToken, setRequestId, setActiveStep, declaration?.nid],
  );

  const onResendOtp = useCallback(async () => {
    if (!declaration?.nid) {
      return;
    }
    const otpResult = await generateOTP(declaration?.nid);
    if (otpResult && typeof otpResult === 'string') {
      setOtpToken(otpResult);
    }
  }, [declaration?.nid, setOtpToken]);

  const CustomOTP = useMemo(
    () =>
      activeStep === steps?.OTP_VERIFICATION ? (
        <OTP
          setForceResend={setForceResend}
          forceResend={forceResend}
          resendAction={onResendOtp}
          onSubmit={onSubmitOtp}
          isPage={false}
          showOTPFields
          title={t('VerificationCode.Title')}
          message={t('authentication.messages.withoutNumber')}
        />
      ) : null,
    [
      forceResend,
      steps?.OTP_VERIFICATION,
      activeStep,
      onSubmitOtp,
      onResendOtp,
      t,
    ],
  );

  return (
    <Fragment>
      {CustomOTP}
      <Loader visible={applicationLoading || otpLoading} />
    </Fragment>
  );
};
