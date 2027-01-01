import React, { memo } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useWithdrawSuccessController from './controller';

const DrahimWithdrawSuccess: React.FC = () => {
  const { handleDone } = useWithdrawSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{key:"neopWallet&Vas.ConfReq.Title"}}
      primaryButton={{ label: {key:"Done.Button"}, onCustomPress: handleDone }}
    />
  );
};

export default memo(DrahimWithdrawSuccess);
