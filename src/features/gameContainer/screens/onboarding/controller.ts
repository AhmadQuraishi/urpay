import Config from 'src/features/gameContainer/utils/config';
import {IOnboardingController} from '../../interface/onboarding.interface';
import {useCallback, useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {Util} from 'urpay/utils/index';
import api from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {PrivateRoutes} from 'src/routes/RoutesList';
import AppContext, {GAME_CONTAINER_ONBOARDING} from 'urpay/utils/AppContext';

const useController = (): IOnboardingController => {
  const instance = Config.getInstance();

  const config = instance.getConfig();
  const wasGameStarted = instance.isGameStarted();
  const isGameActive = instance.getGameStatus();
  const data = config.howToPlay;
  const backgroundImage = instance.getBGURL();
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const [isGameStarted, setGameStarted] = useState(false);
  const [isEligiable, setIsEligiable] = useState(false);
  const dispatch = useDispatch();

  const navigation = useNavigation();
  const screenSize = Util.Functions.GetDeviceDimensions();

  const getData = async () => {
    api.API_Calls.GameContainer.checkUserEligibility()
      .then((item) => {
        if (!item?.withError) {
          setIsEligiable(
            item?.isEligible === true && item?.remainingAttempts > 0
          );
        } else {
          dispatch(SetToast(api.getErrorMessage(item?.errorCode), 'danger'));
        }
      })
      .catch((e) => {
        console.log('ERROR :::: >>> ', e);
      });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const startGameAction = useCallback(() => {
    AppContext.put(
      GAME_CONTAINER_ONBOARDING + instance.getGameId(),
      true,
      true
    );
    if (wasGameStarted && !isEligiable) {
      navigation.navigate(PrivateRoutes.GAME_ROUTES.DASHBOARD);
    } else {
      navigation.navigate(PrivateRoutes.GAME_ROUTES.GAME);
    }
  }, [isEligiable]);

  useEffect(() => {
    getData();
  }, []);

  return {
    data,
    isTermsAccepted,
    setIsTermsAccepted,
    isGameStarted,
    setGameStarted,
    goBack,
    screenSize,
    startGameAction,
    isEligiable,
    backgroundImage,
    isGameActive,
    wasGameStarted,
  };
};

export default useController;
