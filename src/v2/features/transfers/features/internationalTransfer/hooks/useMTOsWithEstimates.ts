/**
 * Hook for fetching and managing MTO list with price estimates
 * Uses useMTOs internally and adds estimate fetching functionality
 * Returns MTOs with their price estimates/details already included
 */
import {useEffect, useCallback, useRef, useMemo, useState} from 'react';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {MTO_STATUS} from '../constants';
import {isValidAmount, normalizeAmount} from '../utils/amountCalculations';
import {estimateMTOsWithDetails} from '../utils/mtoEstimation';
import {useMTOs, IUseMTOsReturn} from './useMTOs';
import {useInternationalTransferContext} from '../context/useInternationalTransferContext';
import {InternationalTransferScreenNames} from '../types/screens';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';

interface IMTOMeta {
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  exchangeRate?: string | number;
  fee?: number;
  vat?: number;
  moreInfoNeeded?: boolean;
  deliveryOption?: string;
  foreignCurrency?: string;
  cashbackEligible?: boolean;
}

export interface IUseMTOsWithEstimatesReturn extends IUseMTOsReturn {
  refreshMTO: (id: string) => Promise<void>;
  loading: boolean;
}

/**
 * Handle price estimation error
 */
const handleEstimateError = (
  error: unknown,
  mtoId: string,
  mergeMeta: (id: string, meta: Partial<IMTOMeta>, status?: string) => void
): void => {
  mergeMeta(mtoId, {}, MTO_STATUS.FAILED);
};

/**
 * Hook for fetching and managing MTO list with price estimates
 *
 * This hook extends useMTOs by adding automatic price estimation.
 * When amount is provided and valid, it automatically fetches estimates
 * for all MTOs and merges them into the MTO meta.
 *
 * @returns MTOs with estimates and refresh function
 */
export const useMTOsWithEstimates = (): IUseMTOsWithEstimatesReturn => {
  // Get context (single source of truth for routing values)
  const [loading, setLoading] = useState<boolean>(false)
  const context = useInternationalTransferContext();
  const states = context?.states;

  // Extract core routing values from context
  const beneficiaryDetails = states?.beneficiaryDetails;
  const deliveryOption = states?.deliveryOption;
  const receiverCountry = states?.receiverCountry;
  const receiverCurrency = states?.receiverCurrency;
  const amount = states?.amount;
  const fromSAR = states?.fromSAR ?? true;

  // Get wallet number from redux
  const userWallets = useSelector(getUserWallets);
  const walletNumber = userWallets?.[0]?.id as string | undefined;

  // Use base useMTOs hook for MTO list management
  const {mtos, setMTOs, mergeMeta} = useMTOs();

  // Fetch estimates for all MTOs
  const fetchEstimates = useCallback(async () => {
    // Validate amount
    if (!isValidAmount(amount)) {
      // Reset failed MTOs to LOADING if amount is invalid
      setMTOs((prev) =>
        prev.map((mto) =>
          mto.status === MTO_STATUS.FAILED
            ? {...mto, status: MTO_STATUS.LOADING}
            : mto
        )
      );
      return;
    }

    const amountNormalized = normalizeAmount(amount);

    try {
      // Mark all MTOs as loading before fetching
      mtos.forEach((mto) => mergeMeta(mto.id, {}, MTO_STATUS.LOADING));

      // Check if we have required fields from context
      const hasRequiredFields =
        receiverCountry?.countryCode &&
        receiverCurrency?.currencyIso3Code &&
        deliveryOption;

      if (!hasRequiredFields) {
        // Clear loading state if required fields are missing
        mtos.forEach((mto) => mergeMeta(mto.id, {}, MTO_STATUS.SUCCESS));
        return;
      }

      // Use values from context (source of truth)
      const receiveCountry = receiverCountry?.countryCode || '';
      const receiveCurrency = receiverCurrency?.currencyIso3Code || '';
      const finalDeliveryOption = deliveryOption || '';
      setLoading(true)
      const estimates = await estimateMTOsWithDetails({
        mtoIds: mtos.map((mto) => mto.id),
        receiverCountry: {countryCode: receiveCountry},
        receiverCurrency: {currencyIso3Code: receiveCurrency},
        deliveryOption: finalDeliveryOption,
        amount: parseFloat(amountNormalized),
        fromSAR,
        walletNumber,
        beneficiaryId: beneficiaryDetails?.beneficiaryId,
      });

      estimates.forEach((estimate) => {
        if (estimate.meta) {
          mergeMeta(estimate.mtoId, estimate.meta, MTO_STATUS.SUCCESS);
        } else {
          handleEstimateError(
            {message: estimate.error},
            estimate.mtoId,
            mergeMeta
          );
        }
      });
    } catch (e: unknown) {
      // If the orchestration call itself fails, mark all rows as failed to avoid infinite skeleton loading.
      mtos.forEach((mto) => handleEstimateError(e, mto.id, mergeMeta));
    }finally{
      setLoading(false)
    }
  }, [
    mtos,
    amount,
    fromSAR,
    deliveryOption,
    receiverCountry,
    receiverCurrency,
    walletNumber,
    mergeMeta,
    setMTOs
  ]);

  // Memoize MTO IDs string to prevent unnecessary re-renders
  const mtosIdsString = useMemo(
    () =>
      mtos
        .map((mto) => mto.id)
        .sort()
        .join(','),
    [mtos]
  );

  // Fetch estimates when MTOs or amount changes
  // Skip refetching if we're past the TRANSFER_FEE screen (validation already completed)
  useEffect(() => {
    if (mtosIdsString && amount) fetchEstimates();
  }, [mtosIdsString, amount, fromSAR]);

  /**
   * Refresh estimate for a single MTO
   */
  const refreshMTO = useCallback(
    async (id: string) => {
      const mto = mtos.find((m) => m.id === id);
      if (!mto) return;

      // Validate amount
      if (!isValidAmount(amount)) {
        return;
      }

      try {
        mergeMeta(mto.id, {}, MTO_STATUS.LOADING);

        // Check if we have required fields from context
        const hasRequiredFields =
          receiverCountry?.countryCode &&
          receiverCurrency?.currencyIso3Code &&
          deliveryOption;

        if (!hasRequiredFields) {
          return;
        }

        const amountStr = normalizeAmount(amount);
        const adapter = mtoFactory.getAdapter(mto.id);

        // Extract values from context
        const receiveCountry = receiverCountry?.countryCode || '';
        const receiveCurrency = receiverCurrency?.currencyIso3Code || '';
        const finalDeliveryOption = deliveryOption || '';

        const estimateResult = await adapter.estimatePrice({
          receiveCountry,
          deliveryOption: finalDeliveryOption,
          receiveCurrency,
          sendAmount: fromSAR ? parseFloat(amountStr || '0') : undefined,
          receiveAmount: fromSAR ? undefined : parseFloat(amountStr || '0'),
          walletNumber,
          beneficiaryId: beneficiaryDetails?.beneficiaryId,
        });

        // Transform result to meta format
        const meta = {
          sendAmount: estimateResult.sendAmount || 0,
          sendAmountIncludeFeesAndVat:
            estimateResult.sendAmountIncludeFeesAndVat || 0,
          receiveAmount: estimateResult.receiveAmount || 0,
          receiveAmountIncludeFeesAndVat:
            estimateResult.receiveAmountIncludeFeesAndVat || 0,
          exchangeRate: String(estimateResult.exchangeRate || ''),
          fee: estimateResult.fee || 0,
          vat: estimateResult.vat || 0,
          moreInfoNeeded: estimateResult.moreInfoNeeded,
          deliveryOption: estimateResult.deliveryOption || deliveryOption || '',
        };

        mergeMeta(mto.id, meta, MTO_STATUS.SUCCESS);
      } catch (e: unknown) {
        handleEstimateError(e, mto.id, mergeMeta);
      }
    },
    [
      mtos,
      amount,
      fromSAR,
      deliveryOption,
      beneficiaryDetails,
      receiverCountry,
      receiverCurrency,
      walletNumber,
      mergeMeta,
    ]
  );

  return {
    mtos,
    setMTOs,
    mergeMeta,
    refreshMTO,
    loading
  };
};
