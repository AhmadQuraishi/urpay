import { useState, useCallback, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useCardsContext } from '../../context';
import { getUserConsumerId } from 'src/redux/redux.selectors';
import { SetToast } from 'src/redux/redux.actions';
import API from 'src/api';
import { Util } from 'src/util';
import { CardUtils } from '../../util';
import { usePremiumTier } from 'src/hooks/usePremiumTier';

export const useCardsSettingsController = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { cardsDetails, vpan, getCardDetails, selectedCardType, onRefresh } =
    useCardsContext();
  const userConsumerId = useSelector(getUserConsumerId);
  const { isPremiumTier } = usePremiumTier();

  // State for switch values
  const [formState, setFormState] = useState<{
    atm: boolean | null;
    eComm: boolean | null;
  }>({ atm: null, eComm: null });

  // Loading state for switch operations
  const [loading, setLoading] = useState<{
    atm: boolean;
    eComm: boolean;
  }>({ atm: false, eComm: false });

  // Check entitlements
  const IsItemEntitled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.PHISICAL_CARD
  )?.entitled;

  const IsOnlineEntitled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.CARD_ONLINE_TRANSACTIONS
  )?.entitled;

  // Check if it's a digital card
  const isDigitalCard = cardsDetails?.userData === '4';

  // Get product code
  const productCode = cardsDetails?.productCode;
  const cardDesign = cardsDetails?.cardDesign;

  // Initialize CardUtils
  CardUtils.initializeLang();

  // Ensure card details are loaded for the current card
  useEffect(() => {
    if (vpan) {
      // Check if we have card details and if they match the current vpan
      const currentVpan = cardsDetails?.vPan || cardsDetails?.vpan;
      if (!cardsDetails || currentVpan !== vpan) {
        // If we don't have card details or they don't match the current vpan, load them
        console.log(
          'Loading card details for vpan:',
          vpan,
          'Current details vpan:',
          currentVpan
        );
        getCardDetails(vpan);
      }
    }
  }, [vpan, cardsDetails, getCardDetails]);

  // Extract card status and type information
  const cardStatus = cardsDetails?.cardStatus || 'Unknown';
  const cardType = cardsDetails?.cardType || selectedCardType || 'Unknown';
  const isActive = cardStatus === 'ACTIVE';
  const isPhysical = cardType === 'PHYSICAL';

  // Check if it's a signature card
  const isSignatureCard =
    productCode === CardUtils.Constants?.CARD_CODE.SIGNATURE;

  // Check if it's a premium signature card (restricted from termination)
  const isPremiumSignatureCard = isPremiumTier && isSignatureCard;

  // Termination is NOT allowed for premium signature cards (matching old logic)
  const canTerminateCard = !(isPremiumTier && isSignatureCard);

  // Replacement is allowed for physical cards OR premium signature cards (matching old logic)
  const isPhysicalCard = ['1', '2'].indexOf(cardsDetails?.userData) > -1;
  const canReplaceCard = isPhysicalCard || isPremiumSignatureCard;

  const canRequestPhysical = useMemo(() => {
    const supportedTypes = CardUtils.Functions.GetSupportedCardTypes(
      productCode,
      cardDesign
    );

    return (
      isDigitalCard && IsItemEntitled && supportedTypes.includes('PHYSICAL')
    );
  }, [IsItemEntitled, isDigitalCard, productCode, cardDesign]);

  // Debug logging for troubleshooting (can be removed in production)
  useEffect(() => {
    if (!cardsDetails && vpan) {
      console.log('Cards Settings: Missing card details for vpan:', vpan);
    }
  }, [vpan, cardsDetails]);

  // Process card authorization parameters (same logic as old implementation)
  const switchCardAuthATMandEcom = useCallback((param: any) => {
    switch (param.position) {
      case 3: // ATM
        if (param.value === '0') {
          setFormState((prev) => ({ ...prev, atm: true }));
        } else {
          setFormState((prev) => ({ ...prev, atm: false }));
        }
        break;
      case 1: // Online transactions
        if (param.value === '0') {
          setFormState((prev) => ({ ...prev, eComm: true }));
        } else {
          setFormState((prev) => ({ ...prev, eComm: false }));
        }
        break;
    }
  }, []);

  // Load card details and initialize switch values
  useEffect(() => {
    if (cardsDetails?.cardAuthorizationParameters) {
      cardsDetails.cardAuthorizationParameters.forEach((param) => {
        switchCardAuthATMandEcom(param);
      });
    }
  }, [cardsDetails, switchCardAuthATMandEcom]);

  // API call to update card authorization parameters
  const onSubmit = useCallback(
    async (values: { position: number; value: boolean }) => {
      const switchType = values.position === 3 ? 'atm' : 'eComm';

      try {
        // Set loading state
        setLoading((prev) => ({ ...prev, [switchType]: true }));

        const response = await API.API_Calls.CardsV2.CardAuthParamUpdate({
          Vpan: vpan || '',
          AuthParamPosition: values.position as any,
          AuthParamValue: values.value ? '0' : '1',
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        } else {
          // Update local state immediately for UI feedback
          if (values.position === 3) {
            setFormState((prev) => ({ ...prev, atm: values.value }));
          } else {
            setFormState((prev) => ({ ...prev, eComm: values.value }));
          }

          // Show success message
          dispatch(SetToast(t('cards.messages.67'), 'success'));

          // Refresh only the current card details to avoid UI flickering
          if (vpan) {
            getCardDetails(vpan);
          }
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return;
      } finally {
        // Clear loading state
        setLoading((prev) => ({ ...prev, [switchType]: false }));
      }
    },
    [vpan, dispatch, t, getCardDetails]
  );

  // Switch action handler (same logic as old implementation)
  const switcherAction = useCallback(
    (type: string, value: boolean) => {
      switch (type) {
        case 'atm':
          onSubmit({ position: 3, value: value });
          break;
        case 'eComm':
          onSubmit({ position: 1, value: value });
          break;
      }
    },
    [onSubmit]
  );

  return {
    // State
    formState,
    loading,

    // Entitlements
    IsItemEntitled,
    IsOnlineEntitled,
    isDigitalCard,

    // Card Information
    cardStatus,
    cardType,
    productCode,
    isActive,
    isPhysical,

    // Business Logic
    isSignatureCard,
    isPremiumTier,
    isPremiumSignatureCard,
    isPhysicalCard,
    canReplaceCard,
    canTerminateCard,
    canRequestPhysical,

    // Actions
    switcherAction,
  };
};
