/**
 * Transfer Details Screen for International Beneficiary Creation
 *
 * Shows the selected country with delivery and currency selection.
 */

import React from 'react';
import {TransferDetails} from 'src/v2/features/transfers/screens/international';
import {useController} from './useController';

const TransferDetailsScreen: React.FC = () => {
  const {
    selectedCountry,
    selectedDeliveryOption,
    selectedCurrency,
    handleSelectDeliveryOption,
    handleSelectCurrency,
    handleContinue,
  } = useController();

  return (
    <TransferDetails
      selectedCountry={selectedCountry}
      selectedDeliveryOption={selectedDeliveryOption}
      selectedCurrency={selectedCurrency}
      onSelectDeliveryOption={handleSelectDeliveryOption}
      onSelectCurrency={handleSelectCurrency}
      onContinue={handleContinue}
    />
  );
};

export default React.memo(TransferDetailsScreen);
