import { useCallback } from 'react';
import { useTheme } from 'src/Theme/useTheme';

export const useQattaStatus = () => {
    const { AppStylesV2 } = useTheme();

    const getStatusDetails = useCallback((status: string | undefined) => {
        if (!status) return { status: '', statusColor: '' };
        const statusView: any = {
            UNSETTLED: {
                label: 'QattaStatus.Unpaid',
                color: AppStylesV2.new_background_color_4,
            },
            SETTLED: {
                // 
                label: 'QattaStatus.Paid',
                color: AppStylesV2.new_background_color_5,
            },
            REJECTED: {
                label: 'QattaStatus.Rejected',
                color: AppStylesV2.new_background_color_6,
            },
            UNSETTLED_INITIATED: {
                label: 'QattaStatus.InProgress',
                color: AppStylesV2.new_background_color_4,
            },
            SETTLED_PAID: {
                label: 'QattaStatus.Paid',
                color: AppStylesV2.new_background_color_5,
            },
            UNSETTLED_FAILED: {
                label: 'Failed.Status',
                color: AppStylesV2.new_background_color_6,
            },
            ACTIVE: {
                label: 'QattaNStatus.Active',
                color: AppStylesV2.new_background_color_5,
            },
            CLOSED: {
                label: 'expenses.closed',
                color: AppStylesV2.new_background_color_6,
            },
            TO_BE_CLOSED: {
                label: 'QattaNStatus.ClosingSoon',
                color: AppStylesV2.new_background_color_4,
            },
        };

        const statusInfo = statusView[status];
        return {
            status: statusInfo?.label,
            statusColor: statusInfo?.color || AppStylesV2.new_background_color_4
        };
    }, [AppStylesV2]);

    return { getStatusDetails };
};
