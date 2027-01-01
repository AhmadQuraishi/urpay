import React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useController from './useController';

const SuccessScreen: React.FC = () => {
  const {handleDone} = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'neopMoneyReq.ReqRej.SuccessMsg'}}
      primaryButton={{
        label: {key: 'General.Done'},
        onPress: handleDone,
      }}
    />
  );
};

export default React.memo(SuccessScreen);
