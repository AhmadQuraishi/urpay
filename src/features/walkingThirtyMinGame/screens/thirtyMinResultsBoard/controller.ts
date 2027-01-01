import {useEffect, useMemo, useState} from 'react';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {CommonActions, useNavigation} from '@react-navigation/core';
import api from 'urpay/api';
import {LeaderboardUserType} from '../../api/tmGame.types';
import Config from '../../utils/config';
import AppContext, {WALKING_RESULTS} from 'urpay/utils/AppContext';
import {Alert} from 'react-native';
import {findNearest, getDistance} from 'geolib';
import {useIsWalkGameOpened} from '../../utils/useIsWalkGameOpened';

export enum GameStatus {
  START = 'START',
  CONTINUE = 'CONTINUE',
  FINISHED = 'FINISHED',
}

const useController = () => {
  const gameConfig = Config.getInstance().getConfig();
  const navigation = useNavigation();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [data, setData] = useState<LeaderboardUserType[]>([]);
  const [hasData, setHasData] = useState(false);
  const [isLoading, setLoading] = useState(true);
  const [gameTime, setGameTime] = useState(gameConfig.durationInMinutes * 60);
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.START);
  const [disabled, setDisabled] = useState(true);
  const [isPlayed, setIsPlayed] = useState(false);
  const [isOutOfZone, setIsOutOfZone] = useState(false);
  const [userData, setUserData] = useState({
    numberOfSteps: 0,
    caloriesBurned: 0,
    currentRank: 0,
    kilometersWalked: 0,
  });
  let nearestLocation;
  const {isWalkingAvailable} = useIsWalkGameOpened();
  useEffect(async () => {
    await fetchAllData();
    setLoading(false);
  }, []);

  useEffect(() => {
    calculateNearestDistance();
  }, [gameStatus, isWalkingAvailable]);

  const locationNearest = () => {
    nearestLocation = findNearest(
      {
        latitude: api.headerData.lat,
        longitude: api.headerData.long,
      },
      gameConfig.locations
    );
    const distance = getDistance(
      {
        latitude: api.headerData.lat,
        longitude: api.headerData.long,
      },
      {
        latitude: nearestLocation.latitude,
        longitude: nearestLocation.longitude,
      }
    );
    return {distance, nearestLocation};
  };

  const calculateNearestDistance = () => {
    const {nearestLocation, distance} = locationNearest();
    setDisabled(
      nearestLocation.radiusInMeter <= distance ||
        gameStatus === GameStatus.FINISHED ||
        !isWalkingAvailable
    );
    setIsPlayed(gameStatus === GameStatus.FINISHED);
    setIsOutOfZone(nearestLocation.radiusInMeter <= distance);
  };

  const fetchAllData = async () => {
    await checkEligibility();
    await fetchUserData();
    await fetchLeadersBoardData(10);
  };

  const fetchUserData = async () => {
    try {
      const userData = await api.API_Calls.TMGame.getUserData();
      setUserData(userData);
      setHasData(true);
    } catch {
      setHasData(false);
    }
  };

  const fetchLeadersBoardData = async (usersNumber: number) => {
    const numbersOfUser = Config?.getInstance()?.getConfig()?.leaderboardLimits;

    const data = await api.API_Calls.TMGame.getLeadersData(numbersOfUser);
    setData(data);
  };

  const checkEligibility = async () => {
    const data = await api.API_Calls.TMGame.checkEligibility();

    if (data.isEligible) {
      const mmkvData = AppContext.get(WALKING_RESULTS, true);
      if (mmkvData) {
        setGameStatus(GameStatus.CONTINUE);
        setUserData((prev) => ({
          ...prev,
          numberOfSteps: mmkvData.steps,
          caloriesBurned: mmkvData.calories,
          kilometersWalked: mmkvData.distance / 1000,
        }));

        setGameTime(
          gameConfig.durationInMinutes * 60 - mmkvData.timeElapsedInSec
        );
      }
    } else {
      setGameStatus(GameStatus.FINISHED);
    }
  };

  const onRefresh = async () => {
    try {
      setIsRefreshing(true);
      await fetchAllData();
      setIsRefreshing(false);
    } catch (e) {
      Alert.alert(e);
    }
  };

  const navToMap = () => {
    navigation.navigate(PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_MAP);
    // navigation.dispatch(
    //   CommonActions.reset({
    //     index: 0,
    //     routes: [
    //       {name: PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_DASHBOARD},
    //     ],
    //   })
    // );
  };
  const navToOnBoarding = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {name: PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_DASHBOARD},
        ],
      })
    );
  };
  const close = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  };

  const startChallenge = () => {
    const loaction = locationNearest();
    AppContext.put('userStartLocation', loaction?.nearestLocation);
    navigation.navigate(PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER);
  };

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(gameTime / 60);
    const seconds = gameTime % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, [gameTime]);

  return {
    isRefreshing,
    userData,
    data,
    hasData,
    isLoading,
    isPlayed,
    formattedTime,
    gameStatus,
    disabled,
    isOutOfZone,
    startChallenge,
    close,
    onRefresh,
    navToMap,
    navToOnBoarding,
    locationNearest,
  };
};

export default useController;
