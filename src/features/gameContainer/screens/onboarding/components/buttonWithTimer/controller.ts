import {useNavigation} from '@react-navigation/core';
import {t} from 'i18next';
import {useCallback, useEffect, useState} from 'react';
import Config from 'src/features/gameContainer/utils/config';
import {useTimeRemaining} from 'src/features/gameContainer/utils/functions';
import {PrivateRoutes} from 'src/routes/RoutesList';

const useController = (setGameStarted) => {
  const instance = Config.getInstance();
  const {start} = instance.getDates();
  const targetDate = start;

  const {days, hours, minutes, seconds, total} = useTimeRemaining(targetDate);

  const [buttonLabel, setButtonLabel] = useState(t('GetStartedIn.WRButton'));
  const [isCounterActive, setIsCounterActive] = useState(true);

  const pad = (n) => String(n).padStart(2, '0');

  useEffect(() => {
    const counterActive = total > 0;
    if (counterActive) {
      setGameStarted(false);
      const Timer =
        days >= 1
          ? `${days} ${t('general.Days')}`
          : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
      setButtonLabel(t('GetStartedIn.WRButton', {Timer}));
    } else {
      setGameStarted(true);
      setIsCounterActive(false);
      setButtonLabel(t('LetsPlay.Button'));
    }
  }, [total]);

  return {
    buttonLabel,
    isCounterActive,
  };
};

export default useController;
