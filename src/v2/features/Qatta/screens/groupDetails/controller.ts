import { useState, useCallback } from 'react';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import QattaAPI from '../../api';
import { useQattaStatus } from '../../hooks/useQattaStatus';
import { useQattaIcons } from '../../hooks/useQattaIcons';
import { useFocusRefresh } from '../../hooks/useFocusRefresh';
import { useQattaTotals } from '../../hooks/useQattaTotals';
import { DEFAULT_PAGE_SIZE } from '../../utils/constants';
import { transformReceivedExpense, transformSentExpense, transformGroupMemberToContact } from '../../utils/transformers';

type QattaDetailsRouteProp = RouteProp<{
    params: {
        groupId: string;
        groupName: string;
        groupStatus?: string;
        groupIcon?: string;
    };
}, 'params'>;

export const useController = () => {
    const route = useRoute<QattaDetailsRouteProp>();
    const navigation = useNavigation();
    const { getStatusDetails } = useQattaStatus();
    const { qattaIcons } = useQattaIcons();

    const { groupId } = route.params || {};

    const [subTab, setSubTab] = useState<'pay' | 'receive'>('receive');
    // Initialize with params, update from API
    const [groupName, setGroupName] = useState(route.params?.groupName);
    const [groupIcon, setGroupIcon] = useState(route.params?.groupIcon);
    const [groupMemberStatus, setGroupMemberStatus] = useState<string | undefined>(route.params?.groupStatus);

    const [loading, setLoading] = useState(false);
    const [itemCount, setItemCount] = useState(0);
    const [currentItems, setCurrentItems] = useState<any[]>([]);

    const refreshTrigger = useFocusRefresh();
    const { totals } = useQattaTotals(groupId, refreshTrigger);

    const handleSubTabPress = useCallback((tab: 'pay' | 'receive') => {
        setSubTab(tab);
    }, []);



    const fetchData = useCallback(async (request?: any) => {
        setLoading(true);
        try {
            // ScreenListView passes the previous response's pagination back
            const previousOffset = request?.pagination?.offset || 0;
            let data: any[] = [];
            let totalCount: number | undefined;
            const commonParams = {
                limit: DEFAULT_PAGE_SIZE,
                offset: previousOffset,
                withExtraInfo: true,
                invalidateCache: previousOffset === 0,
                groupId,
            };

            let info: any;

            if (subTab === 'pay') {
                // Qatta to Pay (Received Shares)
                const response = await QattaAPI.getReceivedShare({
                    ...commonParams,
                    shareStatusCategory: 'UNSETTLED',
                });

                if (response.body?.receivedShares) {
                    data = response.body.receivedShares.map((item: any) =>
                        transformReceivedExpense(item, getStatusDetails)
                    );
                    totalCount = response.body.receivedSharesCount;
                }
                info = response.body?.expenseGroupInformation;
            } else {
                // Qatta to Receive (Sent Expenses)
                const response = await QattaAPI.getSentExpenses({
                    ...commonParams,
                    expenseStatus: 'UNSETTLED',
                });

                if (response.body?.sentExpenses) {
                    data = response.body.sentExpenses.map(item =>
                        transformSentExpense(item, getStatusDetails)
                    );
                    totalCount = response.body.sentExpensesCount;
                }
                info = response.body?.expenseGroupInformation;
            }

            // Update local state if we got new group info
            if (info) {
                if (info.groupName) setGroupName(info.groupName);
                if (info.groupIconId) setGroupIcon(info.groupIconId);
                if (info.groupMemberStatus) setGroupMemberStatus(info.groupMemberStatus);
            }

            setItemCount(data.length);
            setCurrentItems(data);
            setLoading(false);

            // Calculate next offset for pagination
            const nextOffset = previousOffset + data.length;
            // Return null pagination when no more data to fetch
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
    }, [subTab, groupId, getStatusDetails, refreshTrigger]);

    const handleItemPress = useCallback((id: string, item: any) => {
        (navigation as any).navigate('QattaDetails', {
            expenseId: item.expenseId,
            groupId,
            isReceived: item.isReceived,
        });
    }, [navigation, groupId]);

    // Navigate to create Qatta within this group
    const handleAddQatta = useCallback(async () => {
        try {
            const response = await QattaAPI.getExpenseGroupMembersList({ groupId });

            if (response.withError) {
                console.error('Failed to fetch group members');
                return;
            }

            // Transform members to selectedContacts format
            const groupMembers: Record<string, any> = {};
            if (response.body?.members) {
                response.body.members.forEach((member: any) => {
                    const contact = transformGroupMemberToContact(member);
                    if (contact) {
                        groupMembers[member.memberMobile] = contact;
                    }
                });
            }

            (navigation as any).navigate('CreateIconSelection', {
                qattaType: 'single',
                groupId,
                groupName,
                groupMembers,
            });
        } catch (error) {
            console.error('Error fetching group members:', error);
        }
    }, [navigation, groupId, groupName]);



    // Navigate to history screen for this group
    const handleHistoryPress = useCallback(() => {
        (navigation as any).navigate('QattaHistory', {
            historyType: 'single',
            isQattaToPay: subTab === 'pay',
            groupId,
        });
    }, [navigation, subTab, groupId]);

    // Navigate to pay multiple screen
    const handlePayMultiple = useCallback(() => {
        (navigation as any).navigate('PayMultipleSelection', {
            receivedShares: currentItems,
            groupId,
        });
    }, [navigation, currentItems, groupId]);

    // Navigate to edit group
    const handleEditGroup = useCallback(() => {
        (navigation as any).navigate('EditGroup', {
            groupId,
            groupName,
            groupStatus: groupMemberStatus || route.params?.groupStatus,
            groupIcon,
        });
    }, [navigation, groupId, groupName, groupIcon, groupMemberStatus, route.params?.groupStatus]);

    return {
        groupId,
        groupName,
        groupStatus: getStatusDetails(groupMemberStatus).status,
        groupStatusColor: getStatusDetails(groupMemberStatus).statusColor,
        groupIcon,
        qattaIcons,
        subTab,
        handleSubTabPress,
        fetchData,
        loading,
        totals,
        handleItemPress,
        handleAddQatta,
        handleHistoryPress,
        handleEditGroup,
        itemCount,
        handlePayMultiple,
        showPayMultipleButton: subTab === 'pay' && itemCount > 1,
        canEditGroup: groupMemberStatus === 'ACTIVE',
    };
};
