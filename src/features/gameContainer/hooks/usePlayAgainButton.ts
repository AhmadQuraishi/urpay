import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';
import gameAnalyticsService from '../utils/analytics';
import {EVENTS_NAME} from '../utils/constants';
import Config from '../utils/config';

export const usePlayAgainButton = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const maxUsedAttempts = Config.getInstance().getMaxAttemps();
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
    remainingAttempts <= 0 &&
      gameAnalyticsService.logEvent(EVENTS_NAME.MORE_CLICK_ATTEPTS);
    const navigateTo =
      remainingAttempts <= 0
        ? PrivateRoutes.GAME_ROUTES.MORE_ATTEMPTS
        : PrivateRoutes.GAME_ROUTES.GAME;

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
