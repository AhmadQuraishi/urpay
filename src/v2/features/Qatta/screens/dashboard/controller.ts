import { useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import QattaAPI from '../../api';
import { useQattaStatus } from '../../hooks/useQattaStatus';
import { useFocusRefresh } from '../../hooks/useFocusRefresh';
import { useQattaTotals } from '../../hooks/useQattaTotals';
import { useQattaIcons } from '../../hooks/useQattaIcons';
import { transformReceivedExpense, transformSentExpense, transformGroupItem } from '../../utils/transformers';
import { INDIVIDUAL_GROUP_ID, DEFAULT_PAGE_SIZE, GROUP_STATUS_CATEGORIES } from '../../utils/constants';

type TabType = 'single' | 'group';

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const [selectedTab, setSelectedTab] = useState<TabType>('single');
    const [subTab, setSubTab] = useState<'pay' | 'receive'>('pay');
    const [loading, setLoading] = useState(false);
    const [itemCount, setItemCount] = useState(0);
    const [currentItems, setCurrentItems] = useState<any[]>([]);

    const { getStatusDetails } = useQattaStatus();
    const refreshTrigger = useFocusRefresh();
    const { qattaIcons } = useQattaIcons();

    // Only fetch totals for single tab
    const { totals: singleTotals } = useQattaTotals(
        selectedTab === 'single' ? INDIVIDUAL_GROUP_ID : '',
        selectedTab === 'single' ? refreshTrigger : undefined
    );

    const [groupTotals, setGroupTotals] = useState({ toPay: 0, toReceive: 0 });

    const totals = useMemo(() => {
        return selectedTab === 'single' ? singleTotals : groupTotals;
    }, [selectedTab, singleTotals, groupTotals]);

    // Fetch Data
    const fetchData = useCallback(async (request?: any) => {
        setLoading(true);
        try {
            const offset = request?.pagination?.offset || 0;
            const limit = request?.pagination?.limit || DEFAULT_PAGE_SIZE;
            let data: any[] = [];
            let totalCount: number | undefined;
            const commonParams = {
                limit,
                offset,
                withExtraInfo: false,
                invalidateCache: offset === 0,
            };

            if (selectedTab === 'single') {
                if (subTab === 'pay') {
                    // Qatta to Pay (Received Shares)
                    const response = await QattaAPI.getReceivedShare({
                        ...commonParams,
                        withExtraInfo: true,
                        groupId: INDIVIDUAL_GROUP_ID,
                        shareStatusCategory: 'UNSETTLED',
                    });

                    if (response.body?.receivedShares) {
                        data = response.body.receivedShares.map(item =>
                            transformReceivedExpense(item as any, getStatusDetails)
                        );
                        totalCount = response.body.receivedSharesCount;
                    }
                } else {
                    // Qatta to Receive (Sent Expenses)
                    const response = await QattaAPI.getSentExpenses({
                        ...commonParams,
                        groupId: INDIVIDUAL_GROUP_ID,
                        expenseStatus: 'UNSETTLED',
                    });

                    if (response.body?.sentExpenses) {
                        totalCount = response.body.sentExpensesCount;
                        data = response.body.sentExpenses.map(item =>
                            transformSentExpense(item, getStatusDetails)
                        );
                    }
                }
            } else {
                // Group Qatta
                const response = await QattaAPI.getGroupQattaExpenses({
                    limit,
                    offset,
                    withExtraInfo: true,
                    groupMemberStatusCategory: GROUP_STATUS_CATEGORIES.ACTIVE
                });

                if (response.body) {
                    // Update Group Totals
                    setGroupTotals({
                        toPay: response.body.unsettledReceivedSharesTotalAmount || 0,
                        toReceive: response.body.unsettledSentSharesTotalAmount || 0
                    });

                    if (response.body.groups) {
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
            }

            setItemCount(data.length);
            setCurrentItems(data);
            setLoading(false);

            const hasMore = totalCount !== undefined ? (offset + data.length < totalCount) : (data.length >= limit);

            return {
                data,
                pagination: hasMore ? {
                    count: totalCount,
                    offset: offset + limit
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
    }, [selectedTab, subTab, getStatusDetails, refreshTrigger, singleTotals]); // Added singleTotals to depo for safety, though not strictly needed for fetchData logic itself


    // Tab handlers
    const handleTabPress = useCallback((tab: TabType) => {
        setSelectedTab(tab);
    }, []);

    const handleSubTabPress = useCallback((tab: 'pay' | 'receive') => {
        setSubTab(tab);
    }, []);

    // Static chips config
    const chipsList: IChoiceChipProps<TabType>[] = useMemo(() => [
        {
            label: { key: 'SingleQatta.Tab' },
            payload: 'single',
        },
        {
            label: { key: 'GroupQatta.Tab' },
            payload: 'group',
        },
    ], []);

    // Navigation handlers - belong in controller
    const handleAddPress = useCallback(() => {
        (navigation as any).navigate('CreateIconSelection', {
            qattaType: selectedTab,
        });
    }, [navigation, selectedTab]);

    const handlePayMultiple = useCallback(() => {
        (navigation as any).navigate('PayMultipleSelection', {
            receivedShares: currentItems,
            groupId: INDIVIDUAL_GROUP_ID,
        });
    }, [navigation, currentItems]);

    const handleItemPress = useCallback((id: string, item: any) => {
        if (selectedTab === 'single') {
            (navigation as any).navigate('QattaDetails', {
                expenseId: item.expenseId,
                groupId: INDIVIDUAL_GROUP_ID,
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
    }, [navigation, selectedTab]);

    const handleHistoryPress = useCallback(() => {
        (navigation as any).navigate('QattaHistory', {
            historyType: selectedTab,
            isQattaToPay: subTab === 'pay',
        });
    }, [navigation, selectedTab, subTab]);

    const handleOldDashboardPress = useCallback(() => {
        (navigation as any).navigate('QATTA_DASHBOARD');
    }, [navigation]);

    return {
        // State
        selectedTab,
        subTab,
        loading,
        totals,
        itemCount,
        // Data
        qattaIcons,
        chipsList,
        // Handlers
        handleTabPress,
        handleSubTabPress,
        handleAddPress,
        handlePayMultiple,
        handleItemPress,
        handleHistoryPress,
        handleOldDashboardPress,
        // Functions
        fetchData,
        // Refresh trigger (increments when screen regains focus)
        refreshTrigger,
    };
};
