import {useNavigation} from '@react-navigation/core';
import {useCallback, useEffect, useMemo} from 'react';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {Util} from 'urpay/utils/index';
import {usePlayAgainButton} from '../../hooks/usePlayAgainButton';
import type {ScoreController} from '../../interface/score.interface';
import Config from '../../utils/config';

const useController = (data): ScoreController => {
  const screenSize = Util.Functions.GetDeviceDimensions();
  const {buttonLabel, updateButtonLabel} = usePlayAgainButton();
  const backgroundImage = Config.getInstance().getShifftedBGURL();
  useEffect(() => {
    updateButtonLabel({
      remainingAttempts: data.route?.params?.response?.remainingAttempts,
      isEligible: data.route?.params?.response?.isEligible,
      usedAttempts: data.route?.params?.response?.usedAttempts,
    });
  }, []);

  const navigation = useNavigation();
  const goBackToHome = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, []);

  const goBackToDashBoard = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_ROUTES.DASHBOARD);
  }, []);

  const goBackToOnboarding = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_ROUTES.ONBOARDING, {isHidden: true});
  }, []);

  const goToMoreAttempts = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_ROUTES.MORE_ATTEMPTS);
  }, []);

  const palyAgaing = useCallback(() => {
    //check the attempts i have to decide to leader board or to playAgain

    goToMoreAttempts();
  }, []);

  const leftIcon = useMemo(
    () => ({icon: 'EidInfo', action: goBackToOnboarding, size: 16}),
    []
  );
  const rightIcon = useMemo(
    () => [{icon: 'Cancel', action: goBackToHome, size: 16}],
    []
  );
  return {
    goBackToDashBoard,
    goToMoreAttempts,
    palyAgaing,
    screenSize,
    leftIcon,
    rightIcon,
    buttonLabel,
    backgroundImage,
  };
};

export default useController;
