/**
 * Controller for International Beneficiary Transfer Details Screen
 */

import {useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../../context';
import {BeneficiaryScreens} from '../../../../types';

export const useController = () => {
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  // Clear beneficiary form data when reaching this screen (e.g. when going back from Details)
  useFocusEffect(
    useCallback(() => {
      if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          beneficiaryData: {},
        }));
      }
    }, [multiStepFlow?.states?.setState])
  );

  const handleSelectDeliveryOption = useCallback(
    (value: string) => {
      if (!value || !multiStepFlow?.states?.setState) return;

      multiStepFlow.states.setState((prev) => ({
        ...prev,
        deliveryOption: value,
        currency:
          prev.deliveryOption === value ? prev.currency : undefined,
      }));
    },
    [multiStepFlow],
  );

  const handleSelectCurrency = useCallback(
    (currency?: {currencyIso3Code: string}) => {
      multiStepFlow?.states?.setState?.((prev) => ({
        ...prev,
        currency,
      }));
    },
    [multiStepFlow],
  );

  const handleContinue = useCallback(() => {
    if (
      multiStepFlow?.states?.deliveryOption &&
      multiStepFlow?.states?.currency?.currencyIso3Code
    ) {
      multiStepFlow?.goToScreen(
        BeneficiaryScreens.INTERNATIONAL_ADD_DETAILS,
      );
    }
  }, [
    multiStepFlow,
    multiStepFlow?.states?.currency?.currencyIso3Code,
    multiStepFlow?.states?.deliveryOption,
  ]);

  const selectedCountry = multiStepFlow?.states?.country;
  const selectedDeliveryOption = multiStepFlow?.states?.deliveryOption;
  const selectedCurrency = multiStepFlow?.states?.currency;

  return {
    selectedCountry,
    selectedDeliveryOption,
    selectedCurrency,
    handleSelectDeliveryOption,
    handleSelectCurrency,
    handleContinue,
  };
};

export default useController;
