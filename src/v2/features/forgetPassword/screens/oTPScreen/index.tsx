import React, {useMemo} from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {useOTPController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';

const OTPScreen: React.FC = () => {
  const {onSubmit, onResend, onCancel, submitting, getLastDigits} =
    useOTPController();

  const loginMobile = ''; // This should come from props or context

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'authentication.verificationCode'},
      subTitleProp: {
        label: {key: 'authentication.messages.3'},
        interpolationMap: {
          MobileNum: `05XXXX${getLastDigits(loginMobile)}`,
        },
      },
      onBack: onCancel,
    }),
    [loginMobile]
  );

  const resendCodeProps: IReSendCodeReviewProps = useMemo(
    () => ({
      timer: 120,
      buttonLabel: {key: 'VerificationCode.Link'},
      label: {key: 'VerificationCode.Hint2'},
      onPress: onResend,
    }),
    [onResend, submitting]
  );

  return (
    <ScreenWithVerificationCode
      numberOfFields={4}
      onSubmit={onSubmit}
      onResendCode={onResend}
      sms={true}
      secureText={false}
      headerProps={headerProps}
      resendCodeProps={resendCodeProps}
      loading={submitting}
    />
  );
};

export default OTPScreen;
