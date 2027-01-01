// @flow
import {useNavigation, useRoute} from '@react-navigation/native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'src/redux/redux.actions';
import {useCardsContext} from '../../../../context';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

type Props = {};

interface RouteParams {
  newPin?: string;
}

const CardsSettingsConfirmNewPin = (props: Props) => {
  const navigation = useNavigation();
  const route = useRoute();
  const {vpan} = useCardsContext();
  const content = useCardsContent('PIN');

  const {newPin} = (route.params as RouteParams) || {};

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const onSubmit = async (pin) => {
    // Compare the confirmed PIN with the original PIN
    if (pin !== newPin) {
      dispatch(SetToast(t('cards.messages.20'), 'warning'));
      return;
    }

    // PINs match, navigate to the next screen or perform the change
    (navigation as any).navigate(
      PrivateRoutes.CARDS.SETTINGS.CHANGE_PIN.CHANGE_PIN,
      {
        newPin: pin,
        vPan: vpan,
      }
    );
  };

  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'ConfirmPinCode.Title'},
        subTitleLabel: content.confirmDes,
        closeIndicator: 'POP',
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default CardsSettingsConfirmNewPin;
