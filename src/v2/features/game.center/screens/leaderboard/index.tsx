import React, {useCallback, useMemo, useRef} from 'react';
import {Animated} from 'react-native';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';
import Divider from 'src/v2/components/atoms/divider';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {useStyle} from 'src/Theme/useStyle';
import {LeaderboardUserType} from '../../api/types';
import TopThree from './components/topThree';
import LeaderboardItem from './components/leaderboardItem';

import useController from './controller';
import styles from './styles';

const LeaderboardScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    leaderBoardUsers,
    currentUserData,
    currentUserDataRef,
    buttonLabel,
    fetchData,
    goToMoreAttempts,
    canShowFloating,
  } = useController();

  const fadeAnim = useRef(new Animated.Value(1)).current;



  const onViewableItemsChanged = useRef(({viewableItems}: any) => {
    const isUserVisible = viewableItems?.some(
      (item: any) =>
        item?.item?.currentRank === currentUserDataRef?.current?.currentRank,
    );
    Animated.timing(fadeAnim, {
      toValue: isUserVisible ? 0 : 1,
      duration: 128,
      useNativeDriver: true,
    }).start();
  });

  const topThreeData = useMemo(
    () => (leaderBoardUsers ? leaderBoardUsers.slice(0, 3) : []),
    [leaderBoardUsers],
  );



  const renderItem = useCallback(
    ({item}: {item: LeaderboardUserType}) => (
      <React.Fragment>
        <LeaderboardItem user={item} currentUser={currentUserData} />
        <Divider type="cell_divider" />
      </React.Fragment>
    ),
    [currentUserData],
  );

  const headerView = useMemo(
    () => (
      <>
        <TopThree
          data={topThreeData}
          currentUserRank={currentUserData?.currentRank}
        />

        <View style={viewStyle.buttonRow}>
          <Button
            type="secondary_default"
            appearance="button_medium"
            label={{key: 'Earn Attempts'}}
            onPress={goToMoreAttempts}
          />
          <Button
            type="primary_default"
            appearance="button_medium"
            label={buttonLabel.text}
            onPress={buttonLabel.action}
            disabled={buttonLabel.disabled}
            style={viewStyle.flexButton}
          />
        </View>
      </>
    ),
    [buttonLabel, currentUserData?.currentRank, goToMoreAttempts, topThreeData, viewStyle.buttonRow],
  );

  return (
    <>
      <ScreenWithListView
        backgroundProps={{
          gradientProps: {
            colors: [
              viewStyle.primary_500,
              viewStyle.primary_300,
              viewStyle.primary_100,
            ],
          },
        }}
        headerProps={{
          headerLabel: 'Leaderboard',
          closeIndicator: 'POP',
          headerColor: viewStyle.content_inverted,
          type: 'action',
        }}
        fetchData={fetchData}
        renderItem={renderItem}
        headerView={headerView}
        onViewableItemsChanged={onViewableItemsChanged.current}
        viewabilityConfig={{itemVisiblePercentThreshold: 50}}
        footerView={<PageSpace size={60} />}
      />

      {canShowFloating && (
        <Animated.View style={[viewStyle.floatingCard, {opacity: fadeAnim}]}>
          <Card>
            <LeaderboardItem
              user={currentUserData}
              currentUser={currentUserData}
              backgroundColor={viewStyle.primary_300}
              textColor={viewStyle.content_inverted}
            />
          </Card>
        </Animated.View>
      )}
    </>
  );
};

export default React.memo(LeaderboardScreen);
