import React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useController from './controller';

const ParentRegistrationSuccess = () => {
  const {handleDone, isLoading} = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'family.messages.sendRequestSuccessMessage'}}
      messageLabel={{key: 'family.messages.sendRequestSuccessMessage'}}
      primaryButton={{
        label: {key: 'General.Done'},
        onCustomPress: handleDone,
        loading: isLoading,
      }}
    />
  );
};

export default React.memo(ParentRegistrationSuccess);
