import {useState, useCallback, useMemo, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useCardsContext} from '../../../context';
import {CardUtils} from '../../../util';
import {SetToast} from 'src/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {usePremiumTier} from 'src/hooks/usePremiumTier';
import {useReasons} from './useReasons';
import {CARD_CODE} from 'src/v2/features/cards/util/constants';

export const TerminateCardController = () => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [selectedReason, setSelectedReason] = useState<string>('');

  // Get data from context and Redux
  const {cardsDetails} = useCardsContext();
  const {isPremiumTier} = usePremiumTier();

  // Determine if it's a digital card
  const isDigitalCard = cardsDetails?.userData === '4';

  // Check if termination is allowed based on premium restrictions (matching old logic)
  useEffect(() => {
    // Initialize CardUtils
    CardUtils.initializeLang();

    const productCode = cardsDetails?.productCode;

    // Check if it's a premium signature card (restricted from termination)
    const isSignatureCard = productCode === CARD_CODE.SIGNATURE;
    const isPremiumSignatureCard = isPremiumTier && isSignatureCard;

    // Termination is NOT allowed for premium signature cards (matching old logic)
    const canTerminateCard = !isPremiumSignatureCard;

    if (!canTerminateCard) {
      dispatch(SetToast(t('cards.terminationNotAllowed'), 'warning'));
      navigation.goBack();
    }
  }, []);

  const allReasons = useReasons();

  // Transform cancellation reasons for RadioGroup
  const cancellationReasons = useMemo(() => {
    let reasons = allReasons;
    if (isDigitalCard) {
      reasons = reasons.filter((item) => item.value !== 'Lost');
    }
    return reasons.map((reason) => ({
      value: reason.value,
      label: reason.label,
    }));
  }, [isDigitalCard, allReasons]);

  const handleReasonSelection = useCallback((reason: string) => {
    setSelectedReason(reason);
  }, []);

  const onRequestCard = useCallback(() => {
    if (selectedReason) {
      (navigation as any).navigate(
        PrivateRoutes.CARDS.SETTINGS.TERMINATE.TERMINATE_CARD_CONFIRMATION,
        {
          selectedReason: selectedReason,
          reasonLabel: cancellationReasons.find(
            (reason) => reason.value === selectedReason
          )?.label,
        }
      );
    } else {
      dispatch(SetToast(t('card.DigCard.ErrorMessage'), 'danger'));
    }
  }, [selectedReason, cancellationReasons, navigation, dispatch, t]);

  return {
    // State
    selectedReason,

    // Computed values
    isDigitalCard,
    cancellationReasons,

    // Actions
    handleReasonSelection,
    onRequestCard,
  };
};
