import React, {useCallback} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import GameCard from '../../components/gameCard';
import useController from './controller';
import styles from './styles';
import {GameCardEntry} from '../../types';
import TutorialBottomSheet from '../../components/modals/tutorialBottomSheet';

const GamesList: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {gamesList, handlePlayGame, handleInfoPress, tutorialSheetRef} = useController();

  const renderGameItem = useCallback(
    (entry: GameCardEntry) => (
      <GameCard
        entry={entry}
        onPlay={handlePlayGame}
        onInfo={handleInfoPress}
      />
    ),
    [handlePlayGame, handleInfoPress]
  );

  const keyExtractor = useCallback(
    (item: GameCardEntry, index: number) => item.id || index.toString(),
    []
  );

  return (
    <>
      <ScreenWithScroll
        headerProps={{
          headerLabel: {key: 'urGames.Dash.Title'},
          subTitleLabel: {key: 'urGames.Dash.Description'},
          closeIndicator: 'POP',
        }}>
        {gamesList.length > 0 && (
          <View style={viewStyle.children}>
            {gamesList.map((item, index) => (
              <View key={keyExtractor(item, index)} style={viewStyle.child}>
                {renderGameItem(item as GameCardEntry)}
              </View>
            ))}
          </View>
        )}
      </ScreenWithScroll>
      <TutorialBottomSheet ref={tutorialSheetRef} />
      
    </>
  );
};

export default React.memo(GamesList);
