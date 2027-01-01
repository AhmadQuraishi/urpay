import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCardsContext} from '../../../context';
import {StackActions, useNavigation} from '@react-navigation/core';
import {useCallback, useEffect} from 'react';
import { useSelector } from 'react-redux';
import { getUserMobile } from 'src/redux/redux.selectors';

const useCardIssuanceIVRController = () => {
  const {onSuccess, otpRequestID, setOnSuccess} = useCardsContext();
  const navigation = useNavigation();
  const userMobile  = useSelector(getUserMobile);

  const onFailed = useCallback(() => {
    // Clear the onSuccess function to prevent activation when user cancels
    setOnSuccess(() => {});
    popScreen();
  }, [setOnSuccess]);

  const popScreen = useCallback(() => {
    const routes = navigation.getState()?.routes ?? [];
    const dashboardIndex =
      routes.findIndex((x) => x.name === PrivateRoutes.CARDS.CARDS_DASHBOARD) ??
      -1;

    if (dashboardIndex === -1) {
      navigation.dispatch(StackActions.popToTop());
    } else {
      navigation.dispatch(StackActions.pop(routes.length - dashboardIndex));
    }
  }, [navigation]);

  // Clear onSuccess when component unmounts to prevent activation after cancellation
  useEffect(() => {
    return () => {
      setOnSuccess(() => {});
    };
  }, [setOnSuccess]);

  return {
    onSuccess: onSuccess,
    requestId: otpRequestID,
    popScreen: popScreen,
    onFailed: onFailed,
    userMobile,
  };
};

export default useCardIssuanceIVRController;
