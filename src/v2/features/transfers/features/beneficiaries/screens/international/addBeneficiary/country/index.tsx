/**
 * Country Selection Screen for International Beneficiary Creation
 * 
 * Reuses the shared country selection component from transfers screens.
 */

import React, {useCallback} from 'react';
import {Country as SharedCountry} from 'src/v2/features/transfers/screens/international';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../../context';
import {BeneficiaryScreens} from '../../../../types';

const CountryScreen: React.FC = () => {
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);

  const handleSelectCountry = useCallback(
    (country: {countryCode: string}) => {
      if (!country?.countryCode) return;

      // Update context with selected country
      if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          country,
          // Clear dependent selections when country changes
          deliveryOption: undefined,
          currency: undefined,
        }));
      }

      // Navigate to next screen
      multiStepFlow?.goToScreen(BeneficiaryScreens.INTERNATIONAL_ADD_TRANSFER_DETAILS);
    },
    [multiStepFlow]
  );

  const selectedCountry = multiStepFlow?.states?.country;

  return (
    <SharedCountry
      selectedCountry={selectedCountry}
      onSelectCountry={handleSelectCountry}
      loading={false}
    />
  );
};

export default React.memo(CountryScreen);

