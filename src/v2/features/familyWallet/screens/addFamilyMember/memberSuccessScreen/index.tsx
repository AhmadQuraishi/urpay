import React from 'react';

import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useController from './controller';

const MemberSuccessScreen = () => {
  const {onPressDone, onPressCompleteKyc, loading} = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'neoMusaned.Summary.Title'}}
      messageLabel={{key: 'FamilyWallet.Invitation.Description', }}
      primaryButton={{
        label: {key: 'General.Done'},
        onPress: onPressDone,
        loading,
      }}
      secondaryButton={{
        label: {key: 'CompleteKidsInfo.Button'},
        onPress: onPressCompleteKyc,
        loading,
      }}/>
  );
};

export default React.memo(MemberSuccessScreen);
