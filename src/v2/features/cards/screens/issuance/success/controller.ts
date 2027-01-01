import {StackActions, useNavigation} from '@react-navigation/core';
import {useCardsContext} from '../../../context';
import {useCallback, useEffect} from 'react';
import {mmkvStorage} from 'src/hooks';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useCardIssuanceSuccessController = () => {
  const navigation = useNavigation<any>();
  const {onRefresh, selectedCardType, cardsDetails, issuanceType} =
    useCardsContext();
  const isPhysical = selectedCardType === 'PHYSICAL';

  // Get the vPan of the newly issued card
  const newCardVPan = cardsDetails?.ResponseCardIdentifier?.vPan;

  useEffect(() => {
    if (typeof onRefresh === 'function') {
      onRefresh();
    }
    if (cardsDetails?.ResponseCardIdentifier?.MaskedPan) {
      mmkvStorage.set(
        cardsDetails.ResponseCardIdentifier.MaskedPan.slice(-4),
        true
      );
    }
  }, []);

  const onDonePress = useCallback(async () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [navigation]);

  const onPressViewCard = useCallback(async () => {
    // Navigate to cards dashboard and show the newly issued card
    const routes = navigation.getState()?.routes ?? [];
    const dashboardIndex =
      routes.findIndex((x) => x.name === PrivateRoutes.CARDS.CARDS_DASHBOARD) ??
      -1;

    if (dashboardIndex === -1) {
      // If dashboard not found in stack, navigate to it with vPan to find the correct card
      (navigation as any).navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
        vPan: newCardVPan,
      });
    } else {
      // Pop back to dashboard to avoid stacking screens
      navigation.dispatch(StackActions.pop(routes.length - dashboardIndex));
      // Navigate with vPan to show the newly issued card
      setTimeout(() => {
        (navigation as any).navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
          vPan: newCardVPan,
        });
      }, 50);
    }
  }, [navigation, newCardVPan]);

  return {
    onDonePress,
    onPressViewCard,
    isPhysical,
    issuanceType,
  };
};

export default useCardIssuanceSuccessController;
