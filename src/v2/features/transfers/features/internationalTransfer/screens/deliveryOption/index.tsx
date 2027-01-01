// @ts-nocheck
import React, {useCallback, useState} from 'react';
import {DeliveryOption as SharedDeliveryOption} from 'src/v2/features/transfers/screens/international';
import {transferService} from 'src/v2/features/transfers/business';
import {useInternationalTransferContext} from '../../context';
import {InternationalTransferScreenNames} from '../../types';

const DeliveryOption: React.FC = () => {
  const context = useInternationalTransferContext();
  const [loading, setLoading] = useState(false);

  const handleSelectDeliveryOption = useCallback(
    async (value: string) => {
      if (!value) return;
      context?.setValues?.({
        deliveryOption: value,
        // Clear dependent selection when delivery option changes
        receiverCurrency: undefined,
      });

      const country = context?.states?.receiverCountry;

      // Pre-fetch currencies to skip the currency screen if only one is available
      if (country?.countryCode) {
        try {
          setLoading(true);
          const currencies = await transferService.getCurrencies({
            receiverCountry: country,
            deliveryOption: value,
          });

          if (currencies?.length === 1) {
            // Auto-select the single currency and skip the currency screen
            context?.setValues?.({
              receiverCurrency: currencies[0],
              fromSAR: true,
            });
            context?.goToScreen?.(
              InternationalTransferScreenNames.ENTER_AMOUNT,
            );
            return;
          }
        } catch {
          // On error, fall through to show the currency screen
        } finally {
          setLoading(false);
        }
      }

      // Navigate to currency selection screen
      context?.goToScreen?.(InternationalTransferScreenNames.CURRENCY);
    },
    [context],
  );

  return (
    <SharedDeliveryOption
      selectedCountry={context?.states?.receiverCountry}
      selectedDeliveryOption={context?.states?.deliveryOption}
      onSelectDeliveryOption={handleSelectDeliveryOption}
      loading={loading}
    />
  );
};

export default React.memo(DeliveryOption);
