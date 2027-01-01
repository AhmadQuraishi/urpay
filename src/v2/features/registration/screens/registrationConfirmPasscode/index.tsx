import React, {useMemo} from 'react';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useController} from './useController';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';

export const RegistrationConfirmPasscode: React.FC = () => {
  const {onSubmit, handleCancel, submitting, isBulkUser} = useController();

  // Header changes for bulk user ported from v1: src/features/authentication/registration/registrationConfirmPasscode.js
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: isBulkUser ? 'POP' : 'BOTH',
      onDismiss: isBulkUser ? undefined : handleCancel,
      headerLabel: isBulkUser
        ? {key: 'LoginReg.SetCode.Header'}
        : {key: 'neopRegistration.ConfPass.Title'},
      subTitleLabel: {key: 'neopRegistration.ConfPass.Description'},
      stepsProps: isBulkUser
        ? undefined
        : {
            steps: 5,
            currentStep: 5,
          },
    }),
    [handleCancel, isBulkUser]
  );

  return (
    <ScreenWithVerificationCode
      headerProps={headerProps}
      numberOfFields={4} // Passcode is typically 6 digits
      onSubmit={onSubmit}
      sms={false} // This is passcode, not SMS
      secureText={true} // Hide passcode input
      loading={submitting}
    />
  );
};
