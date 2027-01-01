import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import useBraceletSetPinController from './controller';
import React from 'react';

const BraceletIssuancePin: React.FC = () => {
  const {onSubmit} = useBraceletSetPinController();
  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'SetPINCode.Title'},
        subTitleLabel: {key: 'neopC&P.BraceCode.Des'},
        closeIndicator: 'POP',
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default React.memo(BraceletIssuancePin);
