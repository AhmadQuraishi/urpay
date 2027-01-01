import { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useCardsContext } from '../../../../context';
import { CardUtils } from '../../../../util';
import { SetToast } from 'src/redux/redux.actions';
import {
  PrivateRoutes as PRV_Routes,
  PrivateRoutes,
} from 'src/v2/routes/RoutesList';
import { usePremiumTier } from 'src/hooks/usePremiumTier';
import { useReasons } from 'src/v2/features/cards/screens/settings/replacement/useReasons.ts';

export const useCardsSettingsReplacementController = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = useState(false);
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [showPasscode, setShowPasscode] = useState(false);

  // Get data from context and Redux
  const { cardsDetails } = useCardsContext();
  const { isPremiumTier } = usePremiumTier();

  const isDigitalCard = cardsDetails?.userData === '4';

  const allReasons = useReasons();


  useEffect(() => {
    CardUtils.initializeLang();

    const productCode = cardsDetails?.productCode;

    // Check if it's a premium signature card (allowed for replacement)
    const isSignatureCard =
      productCode === CardUtils.Constants?.CARD_CODE.SIGNATURE;
    const isPremiumSignatureCard = isPremiumTier && isSignatureCard;

    // Check if it's a physical card
    const isPhysicalCard = ['1', '2'].indexOf(cardsDetails?.userData) > -1;

    // Replacement is allowed for physical cards OR premium signature cards (matching old logic)
    const canReplaceCard = isPhysicalCard || isPremiumSignatureCard;

    if (!canReplaceCard) {
      dispatch(SetToast(t('cards.replacementNotAllowed'), 'warning'));
      navigation.goBack();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const replacementReasons = useMemo(() => {
    CardUtils.initializeLang();

    let reasons = allReasons;
    if (isDigitalCard) {
      reasons = reasons.filter((item) => item.key !== 'DAMAGED');
    }
    return reasons.map((reason) => ({
      value: reason.value.toString(),
      label: reason.label,
    }));
  }, [allReasons, isDigitalCard]);

  const handleReasonSelection = useCallback((reason: string) => {
    setSelectedReason(reason);
  }, []);

  const handleContinue = useCallback(() => {
    if (!selectedReason) {
      dispatch(SetToast(t('cards.selectReplacementReason'), 'warning'));
      return;
    }
    setShowPasscode(true);
  }, [selectedReason, dispatch, t]);

  const onRequestReplacement = useCallback(() => {
    if (selectedReason) {
      (navigation as any).navigate(PrivateRoutes.CARDS.ISSUANCE.ADDRESS, {
        nextScreen:
          PRV_Routes.CARDS.SETTINGS.REPLACEMENT.REPLACEMENT_CARD_CONFIRMATION,
        selectedReason: selectedReason,
        reasonLabel: replacementReasons.find(
          (reason) => reason.value === selectedReason
        )?.label,
      });
    }
  }, [selectedReason, replacementReasons, navigation]);

  return {
    // State
    submitting,
    selectedReason,
    showPasscode,

    // Computed values
    isDigitalCard,
    replacementReasons,

    // Actions
    handleReasonSelection,
    handleContinue,
    onRequestReplacement,
  };
};
