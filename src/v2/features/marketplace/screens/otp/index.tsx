//@flow

import React from 'react';
import OTPV2 from 'src/components/OTPV2';
import {ScreenContainer} from 'src/v2/features/marketplace/digital/components/ScreenContainer';
import useController from './useController';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';

const MarketPlaceOTP = () => {
  const {t, isSubmittingOTP, onOTPSubmit, resendOTP, lastFourDigit} =
    useController();

  return (
    <ScreenWithVerificationCode
      onSubmit={onOTPSubmit}
      onResendCode={resendOTP}
      loading={isSubmittingOTP}
      headerProps={{
        headerLabel: {key: 'VerificationCode.Title'},
        subTitleLabel: {
          key: 'VerificationCode.Des',
          interpolationMap: {lastFourDigit},
        },
        closeIndicator: 'POP',
      }}
      resendCodeProps={{
        label: {key: 'neopCards.VerifiCode.Hint1'},
        buttonLabel: {key: 'ResendCode.Button'},
      }}
    />
  );
};
export default MarketPlaceOTP;
