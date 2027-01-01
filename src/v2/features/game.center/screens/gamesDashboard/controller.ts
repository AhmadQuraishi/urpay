import {useCallback, useRef} from 'react';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {GameCardItem} from '../../types';
import useGameSections from '../../hooks/useGameSections';
import {TutorialBottomSheetRef} from '../../components/modals/tutorialBottomSheet';
import {EarnAttemptsBottomSheetRef} from '../../components/modals/earnAttemptsBottomSheet';

const useController = () => {
  const navigation = useNavigation<any>();
  const tutorialSheetRef = useRef<TutorialBottomSheetRef>(null);
  const earnAttemptsSheetRef = useRef<EarnAttemptsBottomSheetRef>(null);
  const {games: gamesList} = useGameSections();

  const sectionHeaderProps = {
    header: {
      label: 'urpay Mini Games',
      // onPress: () => {
      //   navigation.navigate(PrivateRoutes.GAME_CENTER.GAMES_LIST);
      // },
    },
  };

  const handlePlayGame = useCallback(
    (game: GameCardItem) => {
      if (game.configKey) {
        navigation.navigate(PrivateRoutes.GAME_CENTER.GAME, {
          configKey: game.configKey,
        });
      } else {
        game.onPlay?.();
      }
    },
    [navigation]
  );

  const handleInfoPress = useCallback((game: GameCardItem) => {
    tutorialSheetRef.current?.open(game);
  }, []);

  const handleBannerPress = useCallback(() => {
    earnAttemptsSheetRef.current?.open();
  }, []);

  return {
    tutorialSheetRef,
    earnAttemptsSheetRef,
    gamesList,
    handlePlayGame,
    handleInfoPress,
    handleBannerPress,
    sectionHeaderProps,
  };
};

export default useController;
