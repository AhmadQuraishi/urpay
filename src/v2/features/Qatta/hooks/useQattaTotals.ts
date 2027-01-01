import { useState, useCallback, useEffect } from 'react';
import QattaAPI from '../api';
import { INDIVIDUAL_GROUP_ID } from '../utils/constants';

type Totals = {
    toPay: number;
    toReceive: number;
};

type UseQattaTotalsReturn = {
    totals: Totals;
    fetchTotals: () => Promise<void>;
    loading: boolean;
};

/**
 * Hook for fetching Qatta totals (to pay and to receive amounts).
 * Shared by dashboard and groupDetails screens.
 * 
 * @param groupId - Group ID to fetch totals for (default: INDIVIDUAL_GROUP_ID)
 * @param refreshTrigger - Optional trigger to refetch (e.g., from useFocusRefresh)
 * @returns totals, fetchTotals function, and loading state
 * 
 * @example
 * const refreshTrigger = useFocusRefresh();
 * const { totals, fetchTotals } = useQattaTotals(groupId, refreshTrigger);
 */
export const useQattaTotals = (
    groupId: string = INDIVIDUAL_GROUP_ID,
    refreshTrigger?: number
): UseQattaTotalsReturn => {
    const [totals, setTotals] = useState<Totals>({ toPay: 0, toReceive: 0 });
    const [loading, setLoading] = useState(false);

    const fetchTotals = useCallback(async () => {
        setLoading(true);
        try {
            const commonParams = {
                limit: 1,
                offset: 0,
                withExtraInfo: true,
                invalidateCache: true,
                groupId,
            };

            const [payResponse, receiveResponse] = await Promise.all([
                QattaAPI.getReceivedShare({
                    ...commonParams,
                    shareStatusCategory: 'UNSETTLED',
                }),
                QattaAPI.getSentExpenses({
                    ...commonParams,
                    expenseStatus: 'UNSETTLED',
                }),
            ]);

            setTotals({
                toPay: payResponse.body?.unsettledReceivedSharesTotalAmount || 0,
                toReceive: receiveResponse.body?.unsettledSentSharesTotalAmount || 0,
            });
        } catch (error) {
            console.error('Failed to fetch totals:', error);
        } finally {
            setLoading(false);
        }
    }, [groupId]);

    // Auto-fetch on mount and when refreshTrigger changes
    useEffect(() => {
        fetchTotals();
    }, [fetchTotals, refreshTrigger]);

    return { totals, fetchTotals, loading };
};

export default useQattaTotals;
