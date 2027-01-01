import * as React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {useController} from './controller';

const DisconnectSuccessScreen: React.FC = () => {
  const {consentName, onDone} = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'OB.SuccessDisc.Title'}}
      messageLabel={{
        key: 'OB.SuccessDisc.Description',
        interpolationMap: {consentName},
      }}
      primaryButton={{
        label: {key: 'OpenBanking.DisSuccess.PrimaryButton'},
        onCustomPress: onDone,
      }}
      ignoreDidGoBackShit
    />
  );
};

export default React.memo(DisconnectSuccessScreen);
