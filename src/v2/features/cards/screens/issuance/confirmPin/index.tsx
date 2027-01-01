import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import useCardIssuanceConfirmPinController from './controller';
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
const CardIssuanceConfirmPin: React.FC<ICardIssuanceConfirmPinProps> = ({
  route,
}) => {
  const {pin} = route?.params;

  const {onSubmit} = useCardIssuanceConfirmPinController(pin);
  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'ConfirmPinCode.Title'},
        subTitleLabel: {key: 'ConfirmPinCode.Des'},
        closeIndicator: 'POP',
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default React.memo(CardIssuanceConfirmPin);
