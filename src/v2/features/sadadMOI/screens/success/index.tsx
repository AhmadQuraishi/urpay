import React from 'react';

import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

import {useMOISuccessController} from './useController';

const SadadMOISuccess = () => {
  const {description, onPressDone} = useMOISuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: description}}
      primaryButton={{
        label: {key: 'General.Done'},
        onPress: onPressDone,
      }}
    />
  );
};

export default SadadMOISuccess;
