import { useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import QattaAPI from '../../api';
import { useQattaStatus } from '../../hooks/useQattaStatus';
import { useQattaIcons } from '../../hooks/useQattaIcons';
import { useFocusRefresh } from '../../hooks/useFocusRefresh';
import { transformReceivedExpense, transformSentExpense, transformGroupItem } from '../../utils/transformers';
import { INDIVIDUAL_GROUP_ID, DEFAULT_PAGE_SIZE } from '../../utils/constants';

type HistoryType = 'single' | 'group';
type StatusFilterType = 'SETTLED' | 'REJECTED';

type HistoryRouteProp = RouteProp<{
    params: {
        historyType: HistoryType;
        isQattaToPay?: boolean;
        groupId?: string;
    };
}, 'params'>;

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const route = useRoute<HistoryRouteProp>();
    const { getStatusDetails } = useQattaStatus();
    const { qattaIcons } = useQattaIcons();

    // History type is determined by dashboard's selected tab (passed via navigation)
    const historyType = route.params?.historyType || 'single';
    // For single qatta: isQattaToPay determines if we show received shares (to pay) or sent expenses (to receive)
    const isQattaToPay = route.params?.isQattaToPay ?? true;
    // Group ID - defaults to individual group, but can be specific group for group details history
    const groupId = route.params?.groupId || INDIVIDUAL_GROUP_ID;

    const [statusFilter, setStatusFilter] = useState<StatusFilterType>('SETTLED');
    const [loading, setLoading] = useState(false);

    const refreshTrigger = useFocusRefresh();

    // Fetch data based on history type and filter
    const fetchData = useCallback(async (request?: any) => {
        setLoading(true);
        try {
            // ScreenListView passes the previous response's pagination back
            // We need to track offset from the previous pagination or start at 0
            const previousOffset = request?.pagination?.offset || 0;
            const limit = DEFAULT_PAGE_SIZE;
            let data: any[] = [];
            let totalCount: number | undefined;

            const commonParams = {
                limit,
                offset: previousOffset,
                withExtraInfo: false,
                invalidateCache: previousOffset === 0,
            };

            if (historyType === 'single') {
                if (isQattaToPay) {
                    // Qatta to Pay history - uses getReceivedShare (shares/received endpoint)
                    const receivedResponse = await QattaAPI.getReceivedShare({
                        ...commonParams,
                        groupId,
                        shareStatusCategory: statusFilter,
                    });

                    if (receivedResponse.body?.receivedShares) {
                        data = receivedResponse.body.receivedShares.map(item =>
                            transformReceivedExpense(item as any, getStatusDetails)
                        );
                        totalCount = receivedResponse.body.receivedSharesCount;
                    }
                } else {
                    // Qatta to Receive history - uses getSentExpenses (expenses/sent endpoint)
                    const sentResponse = await QattaAPI.getSentExpenses({
                        ...commonParams,
                        groupId,
                        expenseStatus: statusFilter,
                    });

                    if (sentResponse.body?.sentExpenses) {
                        // Transform raw API response to CellView-compatible format with status details
                        data = sentResponse.body.sentExpenses.map(item =>
                            transformSentExpense(item, getStatusDetails)
                        );
                        totalCount = sentResponse.body.sentExpensesCount;
                    }
                }
            } else {
                // Group history - show closed groups
                const response = await QattaAPI.getGroupQattaExpenses({
                    limit,
                    offset: previousOffset,
                    withExtraInfo: true,
                    groupMemberStatusCategory: 'CLOSED'
                });

                if (response.body?.groups) {
                    data = response.body.groups.map(group =>
                        transformGroupItem(
                            group,
                            getStatusDetails,
                            t('QattaNeUi.QattaDash.Hint1'),
                            t('QattaNeUi.QattaDash.Hint2')
                        )
                    );
                    totalCount = response.body.groupsCount;
                }
            }

            setLoading(false);

            // Calculate next offset for pagination
            const nextOffset = previousOffset + data.length;
            // Return null pagination when no more data to fetch (this stops ScreenListView from loading more)
            const hasMore = totalCount !== undefined && nextOffset < totalCount;

            return {
                data,
                pagination: hasMore ? {
                    offset: nextOffset,
                    count: totalCount
                } : null
            };
        } catch (error) {
            console.error(error);
            setLoading(false);
            return {
                data: [],
                pagination: null
            };
        }
    }, [historyType, isQattaToPay, statusFilter, groupId, getStatusDetails, refreshTrigger, t]);

    // Status filter handler (only for single history)
    const handleStatusPress = useCallback((status: StatusFilterType) => {
        setStatusFilter(status);
    }, []);

    // Status filter chips for single history (Settled/Rejected)
    const statusChipsList: IChoiceChipProps<StatusFilterType>[] = useMemo(() => [
        {
            label: { key: 'Paid.Tab' },
            payload: 'SETTLED',
        },
        {
            label: { key: 'Rejected.Tab' },
            payload: 'REJECTED',
        },
    ], []);

    // Navigation handler for items
    const handleItemPress = useCallback((id: string, item: any) => {
        if (historyType === 'single') {
            (navigation as any).navigate('QattaDetails', {
                expenseId: item.expenseId,
                groupId,
                isReceived: item.isReceived,
            });
        } else {
            (navigation as any).navigate('GroupDetails', {
                groupId: item.id,
                groupName: item.title,
                groupStatus: item.originalItem.groupMemberStatus,
                groupIcon: item.expenseIconId,
            });
        }
    }, [navigation, historyType, groupId]);

    // Get header label based on history type and context
    const headerLabel = useMemo(() => {
        if (historyType === 'group') {
            return { key: 'neopQatta.GrHistory.Header' };
        }
        // Single qatta history
        if (groupId === INDIVIDUAL_GROUP_ID) {
            // Individual qatta history
            return {
                key: isQattaToPay
                    ? 'neopQatta.SentHistory.Header'
                    : 'neopQatta.RecievedHistory.Header'
            };
        } else {
            // Qatta history within a group
            return {
                key: isQattaToPay
                    ? 'neopQatta.SentHistory.Header'
                    : 'neopQatta.RecievedHistory.Header'
            };
        }
    }, [historyType, isQattaToPay, groupId]);

    return {
        // State
        historyType,
        isQattaToPay,
        statusFilter,
        loading,
        // Data
        qattaIcons,
        statusChipsList,
        // Handlers
        handleStatusPress,
        handleItemPress,
        // Functions
        fetchData,
        headerLabel,
    };
};
