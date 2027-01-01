import React, {useMemo} from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {usePasscodeController} from './useController';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';

const PasscodeScreen: React.FC = () => {
  const {onSubmit, onCancel, submitting} = usePasscodeController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH' as const,
      headerLabel: {key: 'authentication.messages.23'},
      subTitleLabel: {key: 'authentication.messages.4'},
    }),
    [onCancel]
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

export default PasscodeScreen;
