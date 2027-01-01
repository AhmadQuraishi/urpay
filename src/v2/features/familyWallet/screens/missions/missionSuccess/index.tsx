import React from 'react';
import useController from './controller';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

const MissionSuccess = () => {
  const {onDone} = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'FamilyWallets.SuccessDAuto1.Status'}}
      messageLabel={{key: 'FamilyWallets.SuccessMission.Description'}}
      primaryButton={{
        label: {key: 'FamilyWallets.SuccessDAuto1.PrimaryButton'},
        onCustomPress: onDone,
      }}
    />
  );
};

export default React.memo(MissionSuccess);
