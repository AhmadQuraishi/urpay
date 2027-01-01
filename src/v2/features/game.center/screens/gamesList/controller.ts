import {useCallback, useRef} from 'react';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {GameCardItem} from '../../types';
import {TutorialBottomSheetRef} from '../../components/modals/tutorialBottomSheet';
import useGameSections from '../../hooks/useGameSections';

const useController = () => {
  const navigation = useNavigation<any>();
  const tutorialSheetRef = useRef<TutorialBottomSheetRef>(null);
  const {games: gamesList} = useGameSections();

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

  return {
    gamesList,
    handlePlayGame,
    handleInfoPress,
    tutorialSheetRef,
  };
};

export default useController;
