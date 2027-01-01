// @ts-nocheck
import {useCallback, useEffect, useState, useMemo} from 'react';
import {useSelector} from 'react-redux';
import {getUserIsAddressFilled} from 'urpay/redux/redux.selectors';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {INTERNATIONAL_TRANSFER_CONSTANTS} from '../../constants';
import {
  TransferJourneyMode,
  InternationalTransferScreenNames,
} from '../../types';
import remoteConfig from 'urpay/utils/remoteConfig';

export const useController = () => {
  const context = useInternationalTransferContext();
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();
  const isAddressFilled = useSelector(getUserIsAddressFilled);

  // Get receiverCurrency from context state (set based on mode)
  const receiverCurrencyObj = context?.states?.receiverCurrency;
  const receiverCurrency = receiverCurrencyObj?.currencyIso3Code;

  // Initialize from context states
  const initialFromSAR = context?.states?.fromSAR ?? true;
  const initialCurrency = initialFromSAR
    ? INTERNATIONAL_TRANSFER_CONSTANTS.defaultCurrencySAR
    : receiverCurrency;

  const [amount, setAmount] = useState(
    context?.states?.amount != null ? String(context?.states?.amount) : ''
  );

  // Note: We don't automatically update fromCurrency when receiverCurrency changes
  // because:
  // - When receiverCurrency is set from currency screen or beneficiary: fromSAR=true (default)
  // - User should explicitly choose to send in foreign currency by selecting the foreign currency tab
  // - The useEffect would cause unwanted automatic switching

  const selectCurrency = useCallback((currency: string) => {
    const isSar =
      currency === INTERNATIONAL_TRANSFER_CONSTANTS.defaultCurrencySAR;

    // In v2, receiverCurrency is the destination currency chosen earlier
    // EnterAmount should only switch whether the sender is paying in SAR or foreign,
    // not change receiverCurrency itself.
    context?.setValues?.({
      fromSAR: isSar,
      amount: '',
    });
  }, []);

  const onConfirm = useCallback(
    (submittedAmount?: number) => {
      context?.setValues({
        amount: submittedAmount != null ? String(submittedAmount) : amount,
      });
      // Navigate to TRANSFER_FEE screen explicitly
      context?.goToScreen?.(
        InternationalTransferScreenNames.TRANSFER_FEE as any
      );
    },
    [amount]
  );

  // Check if we're in estimator mode
  const isEstimatorMode =
    context?.states?.journeyMode === TransferJourneyMode.ESTIMATOR;

  useEffect(() => {
    if (isFocused && context?.states?.amount) context?.resetToInitialState?.();
  }, [isFocused, context?.states?.amount]);

  // Prepare currencies list
  const currencies = useMemo(() => {
    // Use currency codes to keep logic consistent with controller
    if (!receiverCurrency) return [];
    return ['﷼', receiverCurrency].filter(Boolean) as string[];
  }, [receiverCurrency]);

  // Prepare unique suggested amounts to avoid duplicate key warnings
  // Fallback to hardcoded values if remoteConfig is empty (matches old implementation)
  const uniqueSuggested = useMemo(() => {
    const list = remoteConfig.getGeneralConfig().InternationalSuggestions || [];
    const set = new Set<string>();
    const result: Array<string | number> = [];

    // Use remoteConfig values if available
    list.forEach((v: any) => {
      const key = String(v);
      if (!set.has(key) && key.length > 0) {
        set.add(key);
        result.push(v);
      }
    });

    // Fallback to hardcoded values if remoteConfig is empty (legacy: ['100', '500', '1000', '2000'])
    if (result.length === 0) {
      return ['100', '500', '1000', '2000'];
    }

    return result;
  }, []);

  return {
    amount,
    selectCurrency,
    onConfirm,
    setAmount,
    currencies,
    uniqueSuggested,
    isAddressFilled,
    isEstimatorMode,
    context,
  };
};
