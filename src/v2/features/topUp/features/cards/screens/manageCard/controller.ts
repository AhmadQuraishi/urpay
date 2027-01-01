import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigation, useRoute, RouteProp, StackActions } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getSavedCards } from 'urpay/redux/redux.selectors/SavedCards.selectors';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { Util } from 'src/util';
import { useTheme } from 'src/Theme/useTheme';
import { topupUtils } from 'src/v2/features/topUp/utils';
import { t } from 'i18next';
import type { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';

type RouteParams = {
  cardId: string;
};

const useManageCardController = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
  const dispatch = useDispatch();
  const { AppStylesV2 } = useTheme();

  const savedCards = useSelector(getSavedCards);
  const userConsumerId = useSelector(getUserConsumerId);

  const { cardId } = route.params || {};

  // Find the card from saved cards
  const card = useMemo(() => {
    return (savedCards || []).find((c: any) => c.savedCardId === cardId);
  }, [savedCards, cardId]);

  // State
  const [nickname, setNickname] = useState(card?.cardAlias || '');
  const [isPrimary, setIsPrimary] = useState(card?.isPrimary || false);
  const [submitting, setSubmitting] = useState(false);
  const [autoTopupDetails, setAutoTopupDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Refs
  const deleteModalRef = useRef<BottomSheetRef>(null);

  // Update local state when card changes
  useEffect(() => {
    if (card) {
      setNickname(card.cardAlias || '');
      setIsPrimary(card.isPrimary || false);
    }
  }, [card]);

  // Fetch auto topup details on mount
  useEffect(() => {
    fetchAutoTopupDetails();
  }, []);

  const fetchAutoTopupDetails = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.TopUp.GetAutoTopupDetails();
      if (response?.withError) {
        throw response;
      }
      setAutoTopupDetails(response?.body?.cardAutoTopUp || null);
    } catch (error: any) {
      console.error('fetchAutoTopupDetailsError:', error);
      // Don't show error to user, just continue without auto topup data
    } finally {
      setLoading(false);
    }
  }, []);

  // Check if this card is linked to auto topup
  const isLinkedToAutoTopup = useMemo(() => {
    if (!autoTopupDetails || !autoTopupDetails.isCardAutoTopupEnabled) {
      return false;
    }
    return autoTopupDetails.cardId === cardId;
  }, [autoTopupDetails, cardId]);

  // Card display data
  const cardNumber = useMemo(() => {
    return card?.maskedCardNumber || '';
  }, [card]);

  const cardHolderName = useMemo(() => {
    return card?.cardHolderName || '';
  }, [card]);

  const cardType = useMemo(() => {
    const numberNoSpace = String(cardNumber).replace(/\s+/g, '');
    return Util.Functions.GetCreditCardType(numberNoSpace);
  }, [cardNumber]);

  const bankCardProps = useMemo(() => {
    const numberNoSpace = String(cardNumber).replace(/\s+/g, '');
    const type = Util.Functions.GetCreditCardType(numberNoSpace);
    const bottomRightIcon = type === Util.Constants.CREDIT_CARD_TYPES.MASTER ? 'Mastercard' : 'Visa';

    return {
      width: Util.Functions.GetDeviceDimensions().width - 32,
      height: 212,
      cardNumber: `_${cardNumber}`,
      cardHolderName: cardHolderName,
      cardHolderTextSize: 'S' as const,
      cardNumberTextSize: 'S' as const,
      withShadow: false,
      topLeftIcon: type === Util.Constants.CREDIT_CARD_TYPES.MADA 
        ? { iconName: 'MadaLogoCard', fill: AppStylesV2.content_inverted } 
        : undefined,
      bottomRightSection: {
        iconProps: {
          iconName: bottomRightIcon,
          fill: AppStylesV2.content_inverted,
        },
      },
    };
  }, [cardNumber, cardHolderName, cardType, AppStylesV2]);

  // Update nickname
  const onUpdateNickname = useCallback(async () => {
    if (!card || !nickname.trim()) {
      return;
    }

    // If nickname hasn't changed, don't make API call
    if (nickname === card.cardAlias) {
      return;
    }

    try {
      setSubmitting(true);
      const response = await API.API_Calls.TopUp.updateSavedCard({
        savedCardId: card.savedCardId,
        cardAlias: nickname,
      } as any);

      if (response.withError) {
        throw response;
      }

      // Refresh saved cards
      await topupUtils.GetSavedCards();

      dispatch(SetToast(t('profile.messages.7'), 'success'));
    } catch (error: any) {
      console.error('onUpdateNicknameError:', error);
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [card, nickname, dispatch]);

  // Toggle primary status
  const onTogglePrimary = useCallback(async (value: boolean) => {
    if (!card) {
      return;
    }

    try {
      setSubmitting(true);

      const response = await API.API_Calls.TopUp.updateSavedCard({
        savedCardId: card.savedCardId,
        isPrimary: value,
      } as any);

      if (response.withError) {
        throw response;
      }

      // Refresh saved cards
      await topupUtils.GetSavedCards();

      setIsPrimary(value);
      dispatch(SetToast(t('profile.messages.6'), 'success'));
    } catch (error: any) {
      console.error('onTogglePrimaryError:', error);
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [card, dispatch]);

  // Handle delete button press
  const onDeleteCard = useCallback(() => {
    if (isLinkedToAutoTopup) {
      // Show modal if linked to auto topup
      deleteModalRef.current?.open();
    } else {
      // Delete directly if not linked
      handleDeleteConfirm();
    }
  }, [isLinkedToAutoTopup]);

  // Handle delete confirmation
  const handleDeleteConfirm = useCallback(async () => {
    if (!card) {
      return;
    }

    try {
      setSubmitting(true);
      
      // If card is linked to auto topup, disable auto topup first
      if (isLinkedToAutoTopup && autoTopupDetails) {
        try {
          const disableResponse = await API.API_Calls.TopUp.UpdateAutoTopup({
            isCardAutoTopupEnabled: false,
            cardId: autoTopupDetails.cardId,
            autoTopupAmount: autoTopupDetails.autoTopupAmount || 0,
            minimumWalletAmount: autoTopupDetails.minimumWalletAmount || 0,
          } as any);
          
          if (disableResponse.withError) {
            console.error('disableAutoTopupError:', disableResponse);
            // Continue with deletion even if disable fails
          }
        } catch (disableError: any) {
          console.error('disableAutoTopupError:', disableError);
          // Continue with deletion even if disable fails
        }
      }
      
      const data: any = {
        savedCardId: card.savedCardId,
        consumerId: userConsumerId,
      };

      const response = await API.API_Calls.TopUp.deleteSavedCard(
        data,
        false // not auto topup card deletion
      );

      if (response.withError) {
        throw response;
      }

      // Refresh saved cards
      await topupUtils.GetSavedCards();

      dispatch(SetToast(t('profile.messages.4'), 'success'));

      // Pop current screen first
      if(savedCards.length === 1) {
        navigation.dispatch(StackActions.popToTop());
      } else {
        navigation.dispatch(StackActions.pop());
      }

      // If card was linked to auto topup, navigate to settings
      if (isLinkedToAutoTopup) {
        setTimeout(() => {
          (navigation as any).navigate(PrivateRoutes.AUTO_TOPUP.SETTINGS as never);
        }, 300);
      }
    } catch (error: any) {
      console.error('handleDeleteConfirmError:', error);
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [card, userConsumerId, isLinkedToAutoTopup, autoTopupDetails, dispatch, navigation, savedCards]);



  return {
    card,
    nickname,
    setNickname,
    isPrimary,
    submitting,
    loading,
    bankCardProps,
    onUpdateNickname,
    onTogglePrimary,
    onDeleteCard,
    handleDeleteConfirm,
    deleteModalRef,
  };
};

export default useManageCardController;

