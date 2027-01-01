import {useNavigation} from '@react-navigation/core';
import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import AppContext, {GAME_CONTAINER_ONBOARDING} from 'urpay/utils/AppContext';
import API from 'urpay/api';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import GameCenterConfig from '../utils/config';
import gameCenterAPI from '../api';


export function useStartGame() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const [isEligible, setIsEligible] = useState(false);

  // Pre-fetch eligibility on mount — exactly like old getData() in useEffect
  useEffect(() => {
    gameCenterAPI.checkUserEligibility()
      .then((item: any) => {
        if (!item?.withError) {
          setIsEligible(
            item?.isEligible === true && item?.remainingAttempts > 0,
          );
        } else {
          dispatch(SetToast(API.getErrorMessage(item?.errorCode), 'danger'));
        }
      })
      .catch(() => {
        // Eligibility check failed — default to not eligible
      });
  }, [dispatch]);

  // Exact replica of old startGameAction — uses v2 route names
  const startGame = useCallback(() => {
    const config = GameCenterConfig.getInstance();
    AppContext.put(GAME_CONTAINER_ONBOARDING + config.getGameId(), true, true);

    const wasGameStarted = config.isGameStarted();

    if (wasGameStarted && !isEligible) {
      // Not eligible → go to Leaderboard (same as old GAME_ROUTES.DASHBOARD)
      navigation.navigate(PrivateRoutes.GAME_CENTER.LEADERBOARD);
    } else {
      // Eligible → go to Game WebView (same as old GAME_ROUTES.GAME)
      navigation.navigate(PrivateRoutes.GAME_CENTER.GAME);
    }
  }, [isEligible, navigation]);

  /**
   * Navigate to Leaderboard (used when game has no backend config).
   */
  const navigateToLeaderboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_CENTER.LEADERBOARD);
  }, [navigation]);

  return {startGame, isStarting: false, navigateToLeaderboard, isEligible};
}
