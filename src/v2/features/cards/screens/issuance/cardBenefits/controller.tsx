import { useState, useMemo, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useCardsContext } from '../../../context';
import { AVATAR_SIZES } from 'src/v2/components/atoms/avatar/constants';
import { AppStylesV2 } from 'src/AppV2.style';
import { Util } from 'src/util';
import { CARD_CODE, ISSUANCE_TYPE } from 'src/v2/features/cards/util/constants';

const useCardIssuanceDetailsController = () => {
  const navigation = useNavigation<any>();
  const {
    setSelectedCardType,
    currentCard,
    selectedCardType,
    setIssuanceType,
  } = useCardsContext();
  const [requestedPhysicalCard, setRequestedPhysicalCard] = useState(false);
  const IMAGE_HEIGHT =
    (Util.Functions.GetDeviceDimensions().width - 32) * (321 / 506);

  const isLoading = useMemo(() => !currentCard, [currentCard]);

  const navigateToNextStep = useCallback(() => {
    if (
      currentCard?.code === CARD_CODE.BRACELET &&
      currentCard?.issuanceOptions?.length > 1
    ) {
      setSelectedCardType('PHYSICAL');
      navigation.navigate(PrivateRoutes.CARDS.BRACELET.OPTIONS);
      setIssuanceType(ISSUANCE_TYPE.NEW_BRACELET);
    } else if (requestedPhysicalCard) {
      setSelectedCardType('PHYSICAL');
      navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.ADDRESS);
    } else {
      setSelectedCardType('DIGITAL');
      navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.CONFIRMATION);
    }
  }, [requestedPhysicalCard]);

  const onLinkBracelet = useCallback(() => {
    setIssuanceType(ISSUANCE_TYPE.LINK_BRACELET);
    navigation.navigate(PrivateRoutes.CARDS.BRACELET.NFC);
  }, []);

  const checkCardRequestRequirements = useCallback((value) => {
    setRequestedPhysicalCard(value);
  }, []);

  const benefits = useMemo(
    () =>
      currentCard?.benefits?.map((item) => {
        return {
          id: item.title,
          title: { key: item.title },
          subtitle: { key: item.description },
          avatar: {
            iconName: item.icon,
            size: AVATAR_SIZES.SMALL,
            backgroundColor: AppStylesV2.button_tertiary,
          },
        };
      }),
    [currentCard, selectedCardType]
  );

  return {
    onLinkBracelet,
    requestedPhysicalCard,
    checkCardRequestRequirements,
    navigateToNextStep,
    currentCard: currentCard,
    cardType: selectedCardType,
    IMAGE_HEIGHT,
    benefits,
    isLoading,
  };
};

export default useCardIssuanceDetailsController;
