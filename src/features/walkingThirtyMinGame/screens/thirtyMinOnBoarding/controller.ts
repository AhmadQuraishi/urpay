import { useNavigation } from '@react-navigation/core';
import { useEffect, useState } from 'react';
import { PrivateRoutes } from 'src/routes/RoutesList';
import Config from '../../utils/config';
import { t } from 'i18next';

const useController = () => {
  const navigation = useNavigation();
  const data = Config.getInstance().getConfig();
  const [primaryButtonLabel, setPrimaryButtonLabel] = useState(
    t('GetStarted.WRButton')
  );
  const [reached, setReached] = useState(false);
  const startAt = new Date(data.startAt);
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diffMs = startAt.getTime() - now.getTime();

      if (diffMs <= 0) {
        clearInterval(interval);
        setReached(true);
        setPrimaryButtonLabel(t('GetStarted.WRButton'));
        return;
      }

      const diffSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(diffSeconds / (3600 * 24));
      const hours = Math.floor((diffSeconds % (3600 * 24)) / 3600);
      const minutes = Math.floor((diffSeconds % 3600) / 60);
      const seconds = diffSeconds % 60;

      const pad = (n) => String(n).padStart(2, '0');
      const Timer =
        days > 1
          ? `${days} ${t('general.Days')}`
          : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
      setPrimaryButtonLabel(t('GetStartedIn.WRButton', { Timer }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const navToMap = () => {
    navigation.navigate(PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_MAP);
  };

  const navToUserDashboard = () => {
    navigation.navigate(
      PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_BOARD
    );
  };
  return {
    navToMap,
    navToUserDashboard,
    primaryButtonLabel,
    reached,
  };
};

export default useController;
