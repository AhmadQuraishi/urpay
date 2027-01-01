import {useRoute} from '@react-navigation/core';
import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import useController from '../controller';
export interface PasscodeVerificationProps {}
const PasscodeVerification: React.FC<PasscodeVerificationProps> = () => {
  const {getConsumerPrivilege, loading} = useController();
  const onSubmit = async (passcode: string): Promise<boolean> => {
    try {
      return await getConsumerPrivilege(passcode, true);
    } catch (error) {
      return false;
    }
  };
  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'LoginReg.LoginPasscode.Title'},
        subTitleLabel: {key: 'LoginReg.LoginPasscode.Description'},
        closeIndicator: 'POP',
      }}
      loading={loading}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default PasscodeVerification;
