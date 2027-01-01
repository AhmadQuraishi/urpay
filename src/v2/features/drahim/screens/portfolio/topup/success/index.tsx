import React, { memo } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useTopupSuccessController from './controller';

const DrahimTopupSuccess: React.FC = () => {
  const { handleDone } = useTopupSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'neopWallet&Vas.SentSuccess.Title' }}
      messageLabel={{ key: 'neopWallet&Vas.SentSuccess.Description' }}
      primaryButton={{ label: { key: 'Done.Button' }, onCustomPress: handleDone }}
    />
  );
};

export default memo(DrahimTopupSuccess);
