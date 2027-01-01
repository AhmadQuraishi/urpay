// @ts-nocheck
import {useCallback, useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {getUserAvailableBalance} from 'urpay/redux/redux.selectors';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {mtoFactory} from 'src/v2/features/transfers/business';
import {RadioGroupProps} from 'src/v2/components/organisms/radioGroup';
import {useTransferValidation} from '../../hooks/useTransferValidation';
import {proceedToValidation} from '../../utils/proceedToValidation';
import {InternationalTransferScreenNames} from '../../types';
import {
  TRANSFER_TYPES,
  useGetLastPurposeOfTransfer,
} from 'src/v2/features/transfers/hooks/useGetLastPurposeOfTransfer';
import { isHighRiskCountry } from 'src/v2/features/transfers/utils/highRiskCountry';

export const useController = () => {
  const context = useInternationalTransferContext();
  const {t} = useTranslation();
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const [isCheckingDetails, setIsCheckingDetails] = useState(false);
  const {performValidation, isValidating} = useTransferValidation({context});
  const [purposes, setPurposes] = useState<Array<{id: string; name: string}>>(
    []
  );
  const [purposesLoading, setPurposesLoading] = useState(false);

  const selectedMtoId = context?.states?.selectedMtoId;
  const country =
    context?.states?.receiverCountry?.countryCode ||
    context?.states?.beneficiaryDetails?.countryCode;
  const beneficiaryId = context?.states?.beneficiaryDetails?.beneficiaryId;

  useEffect(() => {
    let isActive = true;

    const loadPurposeOptions = async () => {
      if (!selectedMtoId) {
        setPurposes([]);
        setPurposesLoading(false);
        return;
      }

      setPurposesLoading(true);

      try {
        const adapter = mtoFactory.getAdapter(selectedMtoId);
        const currency = context?.states?.receiverCurrency?.currencyIso3Code;
        const deliveryOption = context?.states?.deliveryOption;
        const options = await adapter.getPurposeOfTransferOptions(
          country,
          currency,
          deliveryOption
        );

        if (!isActive) {
          return;
        }

        setPurposes(
          options.map((option) => ({
            id: option.value,
            name: t(option.labelKey),
          }))
        );
      } catch (error) {
        if (!isActive) {
          return;
        }
        console.error('Error getting purpose options from adapter:', error);
        setPurposes([]);
      } finally {
        if (isActive) {
          setPurposesLoading(false);
        }
      }
    };

    loadPurposeOptions();

    return () => {
      isActive = false;
    };
  }, [
    selectedMtoId,
    country,
    context?.states?.receiverCurrency?.currencyIso3Code,
    context?.states?.deliveryOption,
    t,
  ]);

  const selectedPurpose = context?.states?.purposeOfTransfer ?? null;

  // Handle purpose selection
  const onSelectPurpose = useCallback(
    (id: string) => {
      context?.setValues?.({purposeOfTransfer: id});
    },
    [context]
  );

  const commitPurpose = useGetLastPurposeOfTransfer({
    transferType: TRANSFER_TYPES.INTERNATIONAL,
    beneficiaryId,
    purpose: selectedPurpose,
    onPrefill: onSelectPurpose,
    mtoId: selectedMtoId,
  });

  // Navigation to next screen - check missing details and perform validation
  const onNext = useCallback(async () => {
    if (isCheckingDetails || isValidating) return; // Prevent multiple calls

    const selectedMtoId = context?.states?.selectedMtoId;
    const beneficiaryDetails = context?.states?.beneficiaryDetails;
    const purposeOfTransfer = context?.states?.purposeOfTransfer;

    if (!beneficiaryDetails || !selectedMtoId || !purposeOfTransfer) {
      return;
    }

    commitPurpose(purposeOfTransfer);

    // Check missing details before validation
    setIsCheckingDetails(true);
    try {
      const {hasMissingFields} =
        await mtoFactory.getAdapter(selectedMtoId).hasRequiredFields(
          {
            countryCode: beneficiaryDetails.countryCode || '',
            currencyCode: beneficiaryDetails.receiverCurrency || '',
            deliveryOption: beneficiaryDetails.deliveryOption || '',
          },
          beneficiaryDetails,
        );

      if (hasMissingFields) {
        // Navigate to missing beneficiary details screen
        context?.goToScreen?.(
          InternationalTransferScreenNames.MISSING_BENEFICIARY_DETAILS
        );
        return;
      }

      // Use shared utility to proceed to validation
      // Skip missing details check since we just did it
      await proceedToValidation({
        context,
        userAvailableBalance: userAvailableBalance || 0,
        performValidation,
        overrideBeneficiaryId: beneficiaryDetails.beneficiaryId,
        skipMissingDetailsCheck: true, // Already checked above
      });
    } catch (error) {
      // Error handling
      console.error('Error checking missing details:', error);
    } finally {
      setIsCheckingDetails(false);
    }
  }, [
    context,
    userAvailableBalance,
    isCheckingDetails,
    isValidating,
    performValidation,
    commitPurpose,
  ]);

  // Radio group props
    console.log("🚀 ~ useController ~ purposes:", purposes)
  const radioGroupProps: RadioGroupProps = useMemo(
    () => ({
      value: selectedPurpose || undefined,
      onValueChange: onSelectPurpose,
      options: purposes.map((purpose) => ({
        label: purpose.name,
        value: purpose.id,
      })),
      size: 'large',
      showSelectionBackground: true,
      withRadius: true,
      radioPosition: 'end',
    }),
    [purposes, selectedPurpose, onSelectPurpose]
  );

  return {
    radioGroupProps,
    onNext,
    selectedPurpose,
    isCheckingDetails,
    isValidating,
    purposesLoading,
  };
};
