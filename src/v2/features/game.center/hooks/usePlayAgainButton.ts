import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import gameCenterAnalytics from '../utils/analytics';
import {EVENTS_NAME} from '../utils/constants';
import GameCenterConfig from '../utils/config';

export const usePlayAgainButton = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  const maxUsedAttempts = GameCenterConfig.getInstance().getMaxAttempts();

  const [buttonLabel, setButtonLabel] = useState({
    disabled: true,
    text: t('PlayAgain.Button', {attempts: 0}),
    action: () => {},
  });

  const updateButtonLabel = ({
    remainingAttempts = 0,
    isEligible = false,
    usedAttempts = 0,
  }: {
    remainingAttempts: number;
    isEligible: boolean;
    usedAttempts: number;
  }) => {
    if (remainingAttempts <= 0) {
      gameCenterAnalytics.logEvent(EVENTS_NAME.MORE_CLICK_ATTEPTS);
    }
    const navigateTo =
      remainingAttempts <= 0
        ? PrivateRoutes.GAME_CENTER.MORE_ATTEMPTS
        : PrivateRoutes.GAME_CENTER.GAME;

    setButtonLabel({
      disabled: remainingAttempts < 0 || usedAttempts >= maxUsedAttempts,
      text:
        remainingAttempts <= 0
          ? t('EarnMoreAttempts.Button')
          : t('PlayAgain.Button', {attempts: remainingAttempts}),
      action: () => navigation.navigate(navigateTo),
    });
  };

  return {buttonLabel, updateButtonLabel};
};
