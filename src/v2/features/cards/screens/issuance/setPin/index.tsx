import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import useCardIssuanceSetPinController from './controller';
import React from 'react';

const CardIssuancePin: React.FC = () => {
  const {onSubmit} = useCardIssuanceSetPinController();
  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'SetPINCode.Title'},
        subTitleLabel: {key: 'SetPINCode.Des'},
        closeIndicator: 'POP',
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default React.memo(CardIssuancePin);
