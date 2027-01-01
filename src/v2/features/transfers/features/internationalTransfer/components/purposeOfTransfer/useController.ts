// @ts-nocheck
import {useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {mtoFactory} from 'src/v2/features/transfers/business';

export interface IPurposeOfTransferController {
  purposes: Array<{id: string; name: string}>;
  selectedProvider: string | null;
  selectedPurpose: string | null;
  onSelectPurpose: (id: string) => Promise<void>;
  loading: boolean;
}

export const usePurposeOfTransferController =
  (): IPurposeOfTransferController => {
    const context = useInternationalTransferContext();
    const {t} = useTranslation();
    const selectedProvider = context?.states?.selectedMtoId ?? null;
    const selectedPurpose = context?.states?.purposeOfTransfer ?? null;
    const [purposes, setPurposes] = useState<Array<{id: string; name: string}>>(
      []
    );
    const [loading, setLoading] = useState(false);

    const country =
      context?.states?.receiverCountry?.countryCode ||
      context?.states?.beneficiaryDetails?.countryCode;

    useEffect(() => {
      let isActive = true;

      const loadPurposeOptions = async () => {
        if (!selectedProvider) {
          setPurposes([]);
          setLoading(false);
          return;
        }

        setLoading(true);
        try {
          const adapter = mtoFactory.getAdapter(selectedProvider);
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
            setLoading(false);
          }
        }
      };

      loadPurposeOptions();

      return () => {
        isActive = false;
      };
    }, [
      selectedProvider,
      country,
      context?.states?.receiverCurrency?.currencyIso3Code,
      context?.states?.deliveryOption,
      t,
    ]);

    const onSelectPurpose = useCallback(
      async (id: string) => {
        context?.setValues?.({purposeOfTransfer: id});
      },
      [context]
    );

    return {
      purposes,
      selectedProvider,
      selectedPurpose,
      onSelectPurpose,
      loading,
    };
  };
