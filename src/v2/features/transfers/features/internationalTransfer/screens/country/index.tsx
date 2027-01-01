// @ts-nocheck
import React, {useCallback} from 'react';
import {Country as SharedCountry} from 'src/v2/features/transfers/screens/international';
import {useInternationalTransferContext} from '../../context';
import {InternationalTransferScreenNames} from '../../types';

const SelectCountry: React.FC = () => {
  const context = useInternationalTransferContext();

  const handleSelectCountry = useCallback(
    (country: {countryCode: string}) => {
      if (!country?.countryCode) return;
      context?.setValues?.({
        receiverCountry: country,
        // Clear dependent selections when country changes
        deliveryOption: undefined,
        receiverCurrency: undefined,
      });
      // Navigate to next screen after selection
      context?.goToScreen?.(InternationalTransferScreenNames.DELIVERY_OPTION);
    },
    [context]
  );

  return (
    <SharedCountry
      selectedCountry={context?.states?.receiverCountry}
      onSelectCountry={handleSelectCountry}
      loading={context?.states?.loading}
    />
  );
};

export default React.memo(SelectCountry);
