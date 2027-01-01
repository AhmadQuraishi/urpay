import React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useController from './controller';

const UpdateNameSuccessScreen: React.FC = () => {
  const {onDone} = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'sadad.thankYou'}}
      messageLabel={{key: 'neopProfile&Settings.NameUpdated.SuccessMsg'}}
      primaryButton={{
        label: {key: 'general.done'},
        onPress: onDone,
      }}
    />
  );
};

export default React.memo(UpdateNameSuccessScreen);
