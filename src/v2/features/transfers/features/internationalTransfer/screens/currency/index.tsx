// @ts-nocheck
import React, {useCallback} from 'react';
import {Currency as SharedCurrency} from 'src/v2/features/transfers/screens/international';
import {useInternationalTransferContext} from '../../context';
import {InternationalTransferScreenNames} from '../../types';

const Currency: React.FC = () => {
  const context = useInternationalTransferContext();

  const handleSelectCurrency = useCallback(
    (currency: {currencyIso3Code: string}) => {
      if (!currency?.currencyIso3Code) return;
      context?.setValues?.({
        receiverCurrency: currency,
        fromSAR: true, // Currency screen is for selecting receiver currency, so sender always sends SAR
      });
      // Navigate to next screen after selection
      context?.goToScreen?.(InternationalTransferScreenNames.ENTER_AMOUNT);
    },
    [context]
  );

  return (
    <SharedCurrency
      selectedCountry={context?.states?.receiverCountry}
      selectedDeliveryOption={context?.states?.deliveryOption}
      selectedCurrency={context?.states?.receiverCurrency}
      onSelectCurrency={handleSelectCurrency}
      loading={context?.states?.loading}
    />
  );
};

export default React.memo(Currency);
