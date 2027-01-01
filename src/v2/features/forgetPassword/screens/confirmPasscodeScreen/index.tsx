import React, {useMemo} from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {useConfirmPasscodeController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';

const ConfirmPasscodeScreen: React.FC = () => {
  const {onSubmit, submitting} = useConfirmPasscodeController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH' as const,
      headerLabel: {key: 'general.confirmNewPasscode'},
      subTitleLabel: {key: 'authentication.messages.26'},
    }),
    []
  );

  return (
    <ScreenWithVerificationCode
      numberOfFields={4}
      onSubmit={onSubmit}
      sms={false}
      secureText={true}
      headerProps={headerProps}
      loading={submitting}
    />
  );
};

export default ConfirmPasscodeScreen;
