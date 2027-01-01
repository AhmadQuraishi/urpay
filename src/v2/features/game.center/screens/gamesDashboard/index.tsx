import React, {useCallback} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import PromoBanner from '../../components/promoBanner';
import SectionContainer from '../../components/sectionContainer';
import GameCard from '../../components/gameCard';
import useController from './controller';
import styles from './styles';
import {GameCardEntry} from '../../types';
import TutorialBottomSheet from '../../components/modals/tutorialBottomSheet';
import EarnAttemptsBottomSheet from '../../components/modals/earnAttemptsBottomSheet';

const GamesDashboard: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    tutorialSheetRef,
    earnAttemptsSheetRef,
    gamesList,
    handlePlayGame,
    handleInfoPress,
    handleBannerPress,
    sectionHeaderProps,
  } = useController();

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

  return (
    <>
      <ScreenWithScroll
        headerProps={{
          headerLabel: {key: 'UrGameCenter.Welcome.Header'},
          closeIndicator: 'POP',
        }}>
        <View>
          <PromoBanner onPress={handleBannerPress} />
        </View>

        {gamesList.length > 0 && (
          <SectionContainer
            // header={sectionHeaderProps.header}
            items={gamesList}
            keyExtractor={(item) => (item as GameCardEntry).id}
            renderItem={(item) => renderGameItem(item as GameCardEntry)}
          />
        )}
      </ScreenWithScroll>

      <TutorialBottomSheet ref={tutorialSheetRef} />
      <EarnAttemptsBottomSheet ref={earnAttemptsSheetRef} />
    </>
  );
};

export default React.memo(GamesDashboard);
