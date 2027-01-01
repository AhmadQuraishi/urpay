/**
 * Hook to fetch available MoneyGram promo codes
 */

import {useCallback, useEffect, useState} from 'react';
import API from 'urpay/api';
import {Util} from 'urpay/utils';

export interface IPromoCodeItem {
  promoCode: string;
  validUntil: string; // Campaign end date
  usageLimit?: number; // Number of allowed attempts (if configured)
  usedCount?: number; // Current usage count
}

interface UseAvailablePromoCodesResult {
  promoCodes: IPromoCodeItem[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

/**
 * Fetch available MoneyGram promo codes
 * Note: This is a placeholder implementation. The actual API endpoint
 * should be updated based on the Staff Portal campaign configuration API.
 */
export const useAvailablePromoCodes = (): UseAvailablePromoCodesResult => {
  const [promoCodes, setPromoCodes] = useState<IPromoCodeItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPromoCodes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // TODO: Replace with actual API endpoint for MoneyGram promo codes
      // The API should return promo codes configured in Staff Portal
      // For now, using getActiveCampaignDetails as a placeholder
      const response = await API.API_Calls.Transfers.getActiveCampaignDetails({
        transactionType: 'INTERNATIONAL',
      });

      if (response.withError) {
        setError('Failed to load promo codes');
        setPromoCodes([]);
        return;
      }

      // TODO: Map the actual API response to IPromoCodeItem[]
      // The response structure should include:
      // - promoCode value
      // - campaign end date (validUntil)
      // - usage limit per party ID (if configured)
      // For now, returning empty array as placeholder
      const campaign = response.body?.cashbackCampaign;
      if (campaign?.isActive) {
        // Placeholder: Map campaign data to promo codes
        // This should be updated based on actual API response structure
        setPromoCodes([]);
      } else {
        setPromoCodes([]);
      }
    } catch (e: any) {
      setError('Failed to load promo codes');
      setPromoCodes([]);
      console.error('Error fetching promo codes:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPromoCodes();
  }, [fetchPromoCodes]);

  return {
    promoCodes,
    loading,
    error,
    refresh: fetchPromoCodes,
  };
};
