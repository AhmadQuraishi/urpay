import {useCallback, useEffect} from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {usePlayAgainButton} from '../../hooks/usePlayAgainButton';
import GameCenterConfig from '../../utils/config';

type RouteParams = {
  score: string;
  response: {
    score: number;
    remainingAttempts: number;
    isEligible: boolean;
    usedAttempts: number;
  };
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const {buttonLabel, updateButtonLabel} = usePlayAgainButton();
  const backgroundImage = GameCenterConfig.getInstance().getShifftedBGURL();
  const iconUrl = GameCenterConfig.getInstance().getImageUrl('sheepFace');

  const lastRoundScore = Number(route.params?.score ?? 0);
  const totalScore = route.params?.response?.score ?? 0;

  useEffect(() => {
    updateButtonLabel({
      remainingAttempts: route.params?.response?.remainingAttempts ?? 0,
      isEligible: route.params?.response?.isEligible ?? false,
      usedAttempts: route.params?.response?.usedAttempts ?? 0,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToLeaderboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_CENTER.LEADERBOARD);
  }, [navigation]);

  const goToGamesDashboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_CENTER.GAMES_DASHBOARD);
  }, [navigation]);

  return {
    lastRoundScore,
    totalScore,
    iconUrl,
    backgroundImage,
    buttonLabel,
    goToLeaderboard,
    goToGamesDashboard,
  };
};

export default useController;
