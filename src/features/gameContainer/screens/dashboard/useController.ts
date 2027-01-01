import {useNavigation} from '@react-navigation/core';
import {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes} from 'src/routes/RoutesList';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserDetails, getUserWallets} from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';
import {usePlayAgainButton} from '../../hooks/usePlayAgainButton';
import Config from '../../utils/config';
import {convertDate} from '../../utils/functions';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const userDetails = useSelector(getUserDetails);

  const [leaderBoardUser, setLeaderBoardUser] = useState(null);
  const [currentUserData, setCurrentUserData] = useState(null);
  const {buttonLabel, updateButtonLabel} = usePlayAgainButton();
  const currentUserDataRef = useRef({});
  const backgroundImage = Config.getInstance()?.getBGURL();

  const showToast = (errorCode) => {
    const message = API.getErrorMessage(errorCode);
    dispatch(SetToast(message, 'danger'));
  };

  const checkEligibility = async () => {
    try {
      const response = await API.API_Calls.GameContainer.checkUserEligibility();
      if (response?.withError) return showToast(response.errorCode);

      const {
        remainingAttempts = 0,
        isEligible = false,
        usedAttempts = 0,
      } = response;
      updateButtonLabel({remainingAttempts, isEligible, usedAttempts});
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode, error), 'danger'));
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
      console.error('checkEligibility error:', error);
    }
  };

  const fetchLeaderBoardUsers = async () => {
    const limit = Config.getInstance().getLimitsLeaderBoard() || 30;
    try {
      const response = await API.API_Calls.GameContainer.getLeadersData(limit);
      if (response?.withError) {
        showToast(response.errorCode);
        navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        return;
      }
      setLeaderBoardUser(response);
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode, error), 'danger'));
      setTimeout(() => {
        navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
      }, 1000);

      console.error('fetchLeaderBoardUsers error:', error);
    }
  };

  const fetchTransactionHistory = async () => {
    const {startDate, endDate} = Config.getInstance().getGameDates();
    const transactionRequestType = Config.getInstance().getTransactionType();
    const dateFrom = convertDate(startDate);
    const dateTo = convertDate(endDate);
    const walletNum = userWallets?.[0]?.id;

    if (!walletNum) return true;

    try {
      const response = await API.API_Calls.Transfers.transactionHistory({
        offset: 0,
        limit: 1,
        walletNum,
        transactionRequestType: transactionRequestType || 'EID_GAME_PRIZE',
        dateFrom,
        dateTo,
      });

      if (response?.withError) {
        showToast(response.errorCode);
        return true;
      }

      const latestTransaction = response?.body?.transactions?.[0];
      const storedRewardId = AppContext.get('rewaredId', true);

      if (latestTransaction?.id && storedRewardId != latestTransaction?.id) {
        AppContext.put('rewaredId', latestTransaction.id, true);
        navigation.navigate(PrivateRoutes.GAME_ROUTES.SUCCESS, {
          rewardAmount: latestTransaction.amount?.value ?? 0,
        });
        return false;
      }
    } catch (error) {
      console.error('fetchTransactionHistory error:', error);
    }

    return true;
  };

  const fetchCurrentUserData = async () => {
    try {
      const response = await API.API_Calls.GameContainer.getCurrentUserData();
      if (response?.withError) return showToast(response.errorCode);
      const data = {
        ...response,
        firstNameAr: userDetails.consumerFirstName.ar,
        firstNameEn: userDetails.consumerFirstName.en,
        firstNameInitialAr: userDetails.consumerFirstName.ar,
        firstNameInitialEn: userDetails.consumerFirstName.en,
        gender: userDetails.gender,
      };

      setCurrentUserData(data);
      currentUserDataRef.current = data;
    } catch (error) {
      console.error('fetchCurrentUserData error:', error);
    }
  };

  useEffect(() => {
    const init = async () => {
      fetchTransactionHistory().then();
      checkEligibility().then();
      fetchCurrentUserData().then();
      fetchLeaderBoardUsers().then();
    };

    init();
  }, []);

  return {
    buttonLable: buttonLabel,
    leaderBoardUser,
    currentUserData,
    currentUserDataRef,
    backgroundImage,
  };
};
export default useController;
