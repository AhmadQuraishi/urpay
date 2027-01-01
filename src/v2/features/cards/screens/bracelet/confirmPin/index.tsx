import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import useBraceletConfirmPinController from './controller';
import {RouteProp} from '@react-navigation/core';

interface ICardIssuanceConfirmPinProps {
  route: RouteProp<
    {
      params: {
        pin: string;
      };
    },
    'params'
  >;
}
const BraceletIssuanceConfirmPin: React.FC<ICardIssuanceConfirmPinProps> = ({
  route,
}) => {
  const {pin} = route?.params;

  const {onSubmit} = useBraceletConfirmPinController(pin);
  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'ConfirmPinCode.Title'},
        subTitleLabel: {key: 'neopC&P.BeaceConfPIN.Des'},
        closeIndicator: 'POP',
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default React.memo(BraceletIssuanceConfirmPin);
