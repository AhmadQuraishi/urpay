import {useCallback, useEffect, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserDetails, getUserWallets} from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';
import {usePlayAgainButton} from '../../hooks/usePlayAgainButton';
import GameCenterConfig from '../../utils/config';
import {convertDate} from '../../utils/functions';
import gameCenterAPI from '../../api';
import type {LeaderboardUserType} from '../../api/types';
import API from 'urpay/api';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const userWallets = useSelector(getUserWallets);
  const userDetails = useSelector(getUserDetails);

  const [leaderBoardUsers, setLeaderBoardUsers] = useState<LeaderboardUserType[] | null>(null);
  const [currentUserData, setCurrentUserData] = useState<any>(null);
  const currentUserDataRef = useRef<any>({});
  const {buttonLabel, updateButtonLabel} = usePlayAgainButton();
  const backgroundImage = GameCenterConfig.getInstance()?.getBGURL();

  const showToast = useCallback(
    (errorCode: any) => {
      dispatch(SetToast(API.getErrorMessage(errorCode), 'danger'));
    },
    [dispatch],
  );

  const checkEligibility = useCallback(async () => {
    try {
      const response = await gameCenterAPI.checkUserEligibility();
      if (response?.withError) return showToast(response.errorCode);
      const {remainingAttempts = 0, isEligible = false, usedAttempts = 0} = response;
      updateButtonLabel({remainingAttempts, isEligible, usedAttempts});
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    }
  }, [showToast, updateButtonLabel]);

  const fetchLeaderBoardUsers = useCallback(async () => {
    const limit = GameCenterConfig.getInstance().getLimitsLeaderBoard() || 30;
    try {
      const response = await gameCenterAPI.getLeadersData(limit);
      if (response?.withError) {
        showToast(response.errorCode);
        navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        return;
      }
      setLeaderBoardUsers(response);
    } catch (error: any) {
      showToast(error?.errorCode);
      setTimeout(() => navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD), 1000);
    }
  }, [navigation, showToast]);

  const fetchData = useCallback(async () => {
    const limit = GameCenterConfig.getInstance().getLimitsLeaderBoard() || 30;
    try {
      const response = await gameCenterAPI.getLeadersData(limit);
      if (response?.withError) {
        showToast(response.errorCode);
        navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        return {data: [] as LeaderboardUserType[], pagination: undefined as any};
      }
      setLeaderBoardUsers(response);
      return {data: response.slice(3) || [], pagination: undefined as any};
    } catch (error: any) {
      showToast(error?.errorCode);
      setTimeout(() => navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD), 1000);
      return {data: [] as LeaderboardUserType[], pagination: undefined as any};
    }
  }, [navigation, showToast]);

  const fetchCurrentUserData = useCallback(async () => {
    try {
      const response = await gameCenterAPI.getUserData();
      if (response?.withError) return showToast(response.errorCode);
      const data = {
        ...response,
        firstNameAr: userDetails?.consumerFirstName?.ar,
        firstNameEn: userDetails?.consumerFirstName?.en,
        firstNameInitialAr: userDetails?.consumerFirstName?.ar,
        firstNameInitialEn: userDetails?.consumerFirstName?.en,
        gender: userDetails?.gender,
      };
      setCurrentUserData(data);
      currentUserDataRef.current = data;
    } catch (error) {
      console.error('fetchCurrentUserData error:', error);
    }
  }, [showToast, userDetails]);

  const fetchTransactionHistory = useCallback(async () => {
    const {startDate, endDate} = GameCenterConfig.getInstance().getGameDates();
    const transactionRequestType = GameCenterConfig.getInstance().getTransactionType();
    const walletNum = userWallets?.[0]?.id;
    if (!walletNum) return;

    try {
      const response = await API.API_Calls.Transfers.transactionHistory({
        offset: 0,
        limit: 1,
        walletNum,
        transactionRequestType: transactionRequestType || 'EID_GAME_PRIZE',
        dateFrom: convertDate(startDate),
        dateTo: convertDate(endDate),
      });
      if (response?.withError) return;
      const latestTransaction = response?.body?.transactions?.[0];
      const storedRewardId = AppContext.get('rewaredId', true);
      if (latestTransaction?.id && storedRewardId !== latestTransaction?.id) {
        AppContext.put('rewaredId', latestTransaction.id, true);
        navigation.navigate(PrivateRoutes.GAME_CENTER.SUCCESS, {
          rewardAmount: latestTransaction.amount?.value ?? 0,
        });
      }
    } catch (error) {
      console.error('fetchTransactionHistory error:', error);
    }
  }, [navigation, userWallets]);

  useEffect(() => {
    fetchLeaderBoardUsers();
    fetchTransactionHistory();
    checkEligibility();
    fetchCurrentUserData();
  }, []);

  const goToMoreAttempts = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_CENTER.MORE_ATTEMPTS);
  }, [navigation]);

  const goToDashboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [navigation]);

  const canShowFloating =
    currentUserData?.currentRank > 3 && currentUserData?.score > 0;

  return {
    leaderBoardUsers,
    currentUserData,
    currentUserDataRef,
    buttonLabel,
    backgroundImage,
    goToMoreAttempts,
    goToDashboard,
    canShowFloating,
    fetchData,
  };
};

export default useController;
