import {useNavigation} from '@react-navigation/native';
import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCardsContext} from '../../../../context';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

type Props = {};

const CardsSettingsSetNewPin = (props: Props) => {
  const navigation = useNavigation();
  const {vpan} = useCardsContext();
  const content = useCardsContent('PIN');

  const onSubmit = async (pin) => {
    (navigation as any).navigate(
      PrivateRoutes.CARDS.SETTINGS.CHANGE_PIN.CONFIRM_PIN,
      {
        newPin: pin,
        vPan: vpan,
      }
    );
  };

  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'SetPINCode.Title'},
        subTitleLabel: content.setNewDes,
        closeIndicator: 'POP',
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default CardsSettingsSetNewPin;
