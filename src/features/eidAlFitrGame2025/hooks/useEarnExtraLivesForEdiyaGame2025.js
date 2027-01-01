import {useCallback, useEffect} from 'react';
import GameContext from '../context/GameContext';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';

export const useExtraLivesForEdiyaGame2025 = (SuccessScreen) => {
  const navigation = useNavigation();
  const onSuccessCompleted = useCallback(() => {
    if (GameContext.isNavigatedToEarnExtraLives) {
      navigation.reset({
        index: 0,
        routes: [
          {
            name: PrivateRoutes.DASHBOARD.DASHBOARD,
          },
          {
            name: PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_2025,
          },
        ],
      });
      GameContext.isNavigatedToEarnExtraLives = false;
    }
  }, []);

  useEffect(() => {
    GameContext.GetExtraLivesForEidyaGame2025(SuccessScreen);
  }, [SuccessScreen]);
  return {onSuccessCompleted};
};
