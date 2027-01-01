import React, {useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import useController from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IReSendCodeReviewProps} from 'src/v2/components/molecules/resendCodeReview';

const OTPScreen: React.FC = () => {
  const {t} = useTranslation();
  const {handleOTPSubmit, handleResendOTP, headerProps: controllerHeaderProps, lastFourDigits} = useController();
  const [loading, setLoading] = useState(false);

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'authentication.verificationCode'},
      closeIndicator: 'POP',
      subTitleLabel: t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigits,
    }),
    [lastFourDigits, t]
  );

  const resendCodeProps: IReSendCodeReviewProps = useMemo(
    () => ({
      timer: 120,
      buttonLabel: {key: 'VerificationCode.Link'},
      label: {key: 'VerificationCode.Hint2'},
      onPress: async () => {
        setLoading(true);
        try {
          await handleResendOTP();
        } finally {
          setLoading(false);
        }
      },
    }),
    [handleResendOTP]
  );

  const handleSubmit = async (otp: string) => {
    setLoading(true);
    try {
      await handleOTPSubmit(otp);
      // If successful, loading will be false after navigation
    } catch (error) {
      // Error is already handled in the controller with toast messages
      // VerificationCodeView will clear fields on error
      setLoading(false);
      throw error; // Re-throw so VerificationCodeView can handle it
    }
  };

  return (
    <ScreenWithVerificationCode
      numberOfFields={4}
      onSubmit={handleSubmit}
      sms={true}
      secureText={false}
      headerProps={headerProps}
      resendCodeProps={resendCodeProps}
      loading={loading}
    />
  );
};

export default React.memo(OTPScreen);
