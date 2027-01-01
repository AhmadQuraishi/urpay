import React from 'react';
import {useChangeMobileSuccessController} from './useController';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

const ChangeMobileSuccessScreen: React.FC = () => {
  const {goHome} = useChangeMobileSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'neopLogin.NafathComp.Title'}}
      messageLabel={{key: 'neopLogin.NafathComp.Description'}}
      primaryButton={{
        label: {key: 'General.Done'},
        onPress: goHome,
      }}
    />
  );
};

export default ChangeMobileSuccessScreen;
