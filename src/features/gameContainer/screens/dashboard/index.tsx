import {useNavigation} from '@react-navigation/core';
import {t} from 'i18next';
import React, {useCallback, useEffect, useMemo, useRef} from 'react';
import {Animated, ViewStyle} from 'react-native';

import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';

import GameAppHeader from '../components/gameAppHeader';
import HeaderWithAnimation from '../components/headerWithAnimation';
import FloatElement from './components/FloatElement';
import LeaderBoardSkeleton from './components/leaderBoard/LeaderBoardSkeleton';
import RankSection from './components/rankSeaction/RankSections';
import useController from './useController';

import getTestId from 'urpay/utils/getTestId';
import {EmptyView} from 'src/components/emptyView';
import LeaderBoardItem from './components/leaderBoard/leaderBoardItem';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const GameDashboard = () => {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const viewabilityConfig = useRef({itemVisiblePercentThreshold: 50});
  const {AppStylesV2} = useTheme();
  const dimension = Util.Functions.GetDeviceDimensions();

  const {
    buttonLable,
    leaderBoardUser,
    currentUserData,
    currentUserDataRef,
    backgroundImage,
  } = useController();

  const canShowFloatingRecord = currentUserData?.currentRank > 3;

  const handleVisibilityChange = useCallback(
    (isVisible: boolean) => {
      Animated.timing(fadeAnim, {
        toValue: isVisible ? 1 : 0,
        duration: 128,
        useNativeDriver: true,
      }).start();
    },
    [fadeAnim]
  );

  useEffect(() => {
    if (currentUserData?.currentRank < 7) {
      handleVisibilityChange(false);
    }
  }, [currentUserData]);

  /** Detect when user's rank is not visible in list to show the floating component */
  const onViewableItemsChanged = useRef(({viewableItems}) => {
    const isUserVisible = viewableItems?.some((item) => {
      return item?.key && item?.key == currentUserDataRef?.current?.currentRank;
    });
    handleVisibilityChange(!isUserVisible);
  });

  const handleLeftIconPress = () =>
    navigation.navigate(PrivateRoutes.GAME_ROUTES.ONBOARDING, {isHidden: true});

  const handleRightIconPress = () =>
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);

  const renderLeaderboardItem = useCallback(
    ({item}) => {
      return leaderBoardUser?.length ? (
        <LeaderBoardItem user={item} currentUser={currentUserData} />
      ) : (
        <LeaderBoardSkeleton />
      );
    },

    [leaderBoardUser, currentUserData]
  );

  const leaderboardData = useMemo(
    () =>
      leaderBoardUser ? leaderBoardUser?.slice(3) || [] : Array(10).fill({}),
    [leaderBoardUser]
  );

  const style = useStyle(styles);

  return (
    <>
      <HeaderWithAnimation
        height={dimension.height / 3}
        headerComponent={
          <GameAppHeader
            headerText={t('AdhaEid.Time.Header')}
            position="relative"
            leftIcon={{name: 'InformationMap', action: handleLeftIconPress}}
            rightIcon={{name: 'Cancel', action: handleRightIconPress}}
          />
        }
        listProps={{
          ListEmptyComponent: (
            <EmptyView
              {...getTestId('EmptyView.45649dfe-1080-4284-aeae-5a681b2f460c')}
              icon={{name: 'noRank', withBackground: false, iconSize: 56}}
              title={t('general.noRecordFound')}
              containerStyle={{flex: 1, padding: 30, marginTop: 60}}
            />
          ),
          contentContainerStyle: {paddingBottom: 200},
          bounces: false,
          ListHeaderComponent: (
            <RankSection
              backgroundImage={backgroundImage}
              buttonLable={buttonLable}
              data={leaderBoardUser?.slice(0, 3)}
              currentUserRank={currentUserData?.currentRank}
            />
          ),
          data: leaderboardData,
          renderItem: renderLeaderboardItem,
          keyExtractor: (item) => String(item?.currentRank ?? Math.random()),
          onViewableItemsChanged: onViewableItemsChanged.current,
          viewabilityConfig: viewabilityConfig.current,
        }}
      />

      {canShowFloatingRecord && currentUserData?.score > 0 ? (
        <Animated.View style={{opacity: fadeAnim}}>
          <FloatElement style={style.floatElementStyle}>
            <LeaderBoardItem
              background={AppStylesV2.primary_300}
              fontColor={AppStylesV2.content_inverted}
              user={currentUserData}
              currentUser={currentUserData}
            />
          </FloatElement>
        </Animated.View>
      ) : null}
    </>
  );
};

export default GameDashboard;
