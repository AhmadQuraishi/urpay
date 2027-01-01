import { useCallback, useMemo, useState } from 'react';
import { StackActions, useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import { useTheme } from 'src/Theme/useTheme';
import { Util } from 'src/util';
import { getSavedCards } from 'src/redux/redux.selectors/SavedCards.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useTopupContext } from 'src/v2/features/topUp/context/topupContext';
import { topupUtils } from 'src/v2/features/topUp/utils';

const useController = () => {
  const navigation = useNavigation();
  const { AppStylesV2 } = useTheme();
  const savedCards = useSelector(getSavedCards);
  const { setCardInfo, route } = useTopupContext();

  const { width } = Util.Functions.GetDeviceDimensions();
  const cardWidth = useMemo(() => width - 32, [width]);
  const cardHeight = useMemo(() => 212, []);
  const overlap = useMemo(() => 22, []);


  const [expandedIndex, setExpandedIndex] = useState<number | null>(-1);
  const onCardPress = useCallback((idx: number) => {
    setExpandedIndex(prev => (prev === idx ? null : idx));
  }, []);

  const plusAction = useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.TOPUP.SCAN_CARD as never);
  }, [navigation]);

  const manageCard = useCallback((card: any) => {
    (navigation as any).navigate(PrivateRoutes.TOPUP.MANAGE_CARD as never, { cardId: card.savedCardId });
  }, [navigation]);

  const selectCard = useCallback((card: any, popOnSelect?: boolean, onSelectCard?: (card: any) => void) => {
    // Map legacy saved card to v2 cardInfo shape
    const data = topupUtils.CardData(card);

    setCardInfo({
      cardNumber: data.savedCardInfo.maskedCardNumber,
      cardAlias: data.savedCardInfo.cardAlias,
      cardHolderName: data.savedCardInfo.cardHolderName,
      cardId: data.savedCardInfo.cardId,
      cvv2: data.savedCardInfo.cvv2,
      saveCardFlag: data.saveCardFlag,
      isMitEnabled: data.savedCardInfo.isMitEnabled,
      expiryDate: data.savedCardInfo.expiry,
      isPrimary: data.savedCardInfo.isPrimary,
    });

    if (popOnSelect) {
      if (onSelectCard) {
        onSelectCard(card);
      }
      navigation.dispatch(StackActions.pop());
      return;
    }
    if (route === PrivateRoutes.TOPUP.SETTINGS) {
      (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.LIMIT as never);
    } else {

      (navigation as any).navigate(PrivateRoutes.TOPUP.ENTER_AMOUNT as never);
    }

  }, [navigation, setCardInfo]);

  const getCardType = useCallback((card: any) => {
    const numberNoSpace = String(card?.maskedCardNumber || '').replace(/\s+/g, '');
    return Util.Functions.GetCreditCardType(numberNoSpace);
  }, []);

  const getBottomRightIcon = useCallback((card: any) => {
    const type = getCardType(card);
    if (type === Util.Constants.CREDIT_CARD_TYPES.MADA) {
    
      return {
        iconProps: {
          iconName: 'Visa',
          fill: AppStylesV2.content_inverted,
        },
      };
    }
    return undefined;
  }, [getCardType]);


  const getCardIcon = useCallback((card: any) => {

    const type = getCardType(card);
    if (type === Util.Constants.CREDIT_CARD_TYPES.MADA) {
      return 'MadaLogoCard';
    }
    if (type === Util.Constants.CREDIT_CARD_TYPES.MASTER) {
      return 'Mastercard';
    }
    return 'Visa';
  }, [getCardType]);


  const bankCardItems = useMemo(() => {
    return (savedCards || []).map((card: any, idx: number) => {
      // Determine network icons
      const iconName = getCardIcon(card);

      const bankCardProps = {
        width: cardWidth,
        height: cardHeight,
        cardNumber: `_${card?.maskedCardNumber || ''}`,
        cardHolderName: card?.cardHolderName,
        cardHolderTextSize: 'S',
        cardNumberTextSize: 'S',
        withShadow: false,
        topRightIcon: {
          iconName: iconName,
          fill: AppStylesV2.content_inverted,
        },
        bottomRightSection: getBottomRightIcon(card),

      };

      return {
        id: card?.savedCardId || idx,
        rawCard: card,
        bankCardProps,
      };
    });
  }, [savedCards, AppStylesV2, cardWidth, cardHeight, expandedIndex]);

  return {
    plusAction,
    manageCard,
    selectCard,
    bankCardItems,
    overlap,
    expandedIndex,
    onCardPress,
  };
};

export default useController;


