import React, {useMemo} from 'react';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useController} from './useController';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';

export const RegistrationSetupPasscode: React.FC = () => {
  const {onSubmit, handleCancel, isBulkUser} = useController();

  // Header changes for bulk user ported from v1: src/features/authentication/registration/registrationSetupPasscode.js
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: isBulkUser ? 'POP' as const : 'BOTH' as const,
      onDismiss: isBulkUser ? undefined : handleCancel,
      headerLabel: isBulkUser
        ? {key: 'LoginReg.SetCode.Header'}
        : {key: 'neopRegistration.SetPass.Title'},
      subTitleLabel: {key: 'neopRegistration.SetPass.Description'},
      stepsProps: isBulkUser
        ? undefined
        : {
            steps: 5,
            currentStep: 4,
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
    />
  );
};
