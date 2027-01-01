import {useCallback, useEffect, useRef, useState} from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {t} from 'i18next';
import {Util} from 'urpay/utils/index';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import GameCenterConfig from '../../utils/config';
import gameCenterAPI from '../../api';

type RouteParams = {
  rewardAmount?: number;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const config = GameCenterConfig.getInstance();
  const rewardAmount = route.params?.rewardAmount ?? 0;
  const [shareImage, setShareImage] = useState('');
  const captureRef = useRef<{capture: () => Promise<string>} | null>(null);

  let coverUrl = '';
  try {
    coverUrl = config.getImageUrl('rewardsScreenCover');
  } catch {}

  const [currentRank, setCurrentRank] = useState<number | null>(null);

  useEffect(() => {
    const fetchRank = async () => {
      try {
        const response = await gameCenterAPI.getUserData();
        if (!response?.withError && response?.currentRank) {
          setCurrentRank(response.currentRank);
        }
      } catch (error) {
        console.warn('Failed to fetch rank for success screen:', error);
      }
    };
    fetchRank();
  }, []);

  const navToDashboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_CENTER.GAMES_DASHBOARD);
  }, [navigation]);

  const navToLeaderboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_CENTER.LEADERBOARD);
  }, [navigation]);

  const shareImageAction = useCallback(async () => {
    try {
      const uri = shareImage || (await captureRef.current?.capture?.());
      if (uri) {
        Util.Functions.ShareImage(t('AccountDetails.PDF.Title'), uri, 'urpay');
      }
    } catch (e) {
      console.warn('Share reward capture failed:', e);
    }
  }, [shareImage]);

  return {
    coverUrl,
    rewardAmount,
    currentRank,
    shareImage,
    setShareImage,
    captureRef,
    navToDashboard,
    navToLeaderboard,
    shareImageAction,
  };
};

export default useController;
