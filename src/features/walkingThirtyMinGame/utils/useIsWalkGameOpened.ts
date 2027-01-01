import {useRef, useEffect, useState} from 'react';
import Config from './config';
import AppContext, {THIRTY_MIN_GAME} from 'urpay/utils/AppContext';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';

export const useIsWalkGameOpened = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [isWalkingAvailable, setIsWalkingAvailable] = useState(false);
  const checkedRef = useRef(false);
  const navigation = useNavigation();

  useEffect(() => {
    const data = Config.getInstance().getConfig();
    isAvaliable(data);
  }, []);

  const checkOpenGame = () => {
    const data = Config.getInstance().getConfig();
    const startAt = new Date(data.startAt);
    const now = new Date();
    const diffMs = startAt.getTime() - now.getTime();
    const oldId = AppContext.get(THIRTY_MIN_GAME, true);
    if (oldId != data.id || diffMs > 0) {
      AppContext.put(THIRTY_MIN_GAME, data.id, true);
      checkedRef.current = true;
    }
  };
  const isAvaliable = (data) => {
    const startAt = new Date(data.startAt);
    const endAt = new Date(data.endAt);
    const now = new Date();

    const isAvailable = now >= startAt && now <= endAt;
    setIsWalkingAvailable(isAvailable);
  };
  const gameWalkNavigation = () => {
    checkOpenGame();
    if (checkedRef.current) {
      navigation.navigate(PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER);
      checkedRef.current = false;
      return;
    } else {
      navigation.navigate(PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER, {
        screen: PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_BOARD,
      });
    }
  };

  return {gameWalkNavigation, isWalkingAvailable};
};
