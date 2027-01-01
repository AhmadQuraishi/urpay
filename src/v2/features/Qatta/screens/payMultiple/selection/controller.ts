import { useState, useCallback, useMemo } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useQattaIcons } from '../../../hooks/useQattaIcons';

export type PayMultipleSelectionRouteParams = {
    receivedShares: any[];
    groupId: string;
};

export const useController = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const params = route.params as PayMultipleSelectionRouteParams;
    const { qattaIcons } = useQattaIcons();

    const { receivedShares, groupId } = params || {};

    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    // Transform received shares for display, marking UNSETTLED_INITIATED as disabled
    const qattasToSelect = useMemo(() => {
        if (!receivedShares) return [];
        return receivedShares.map((share: any) => ({
            shareId: share.id || share.shareId || share.expenseId,
            title: share.title || share.expenseName,
            amount: share.amount || share.shareAmount,
            expenseId: share.expenseId,
            isDisabled: share.shareStatus === 'UNSETTLED_INITIATED', // Disable items already in payment process
            // Keep original data for payment
            originalShare: share,
        }));
    }, [receivedShares]);

    // Toggle selection - prevent selecting disabled items
    const toggleSelection = useCallback((shareId: string) => {
        const item = qattasToSelect.find(q => q.shareId === shareId);
        // Don't allow selecting disabled items
        if (item?.isDisabled) {
            return;
        }

        setSelectedIds(prev => {
            // Check if we're selecting (not deselecting)
            if (!prev.includes(shareId)) {
                // Enforce maximum 10 items limit (matching v1)
                if (prev.length >= 10) {
                    // Show toast warning
                    return prev; // Don't add, keep current selection
                }
            }

            return prev.includes(shareId)
                ? prev.filter(id => id !== shareId)
                : [...prev, shareId];
        });
    }, [qattasToSelect]);

    // Select/Deselect all - only select enabled items
    const toggleSelectAll = useCallback(() => {
        const enabledIds = qattasToSelect
            .filter(q => !q.isDisabled)
            .map(q => q.shareId);

        setSelectedIds(prev =>
            prev.length === enabledIds.length ? [] : enabledIds
        );
    }, [qattasToSelect]);

    // Check if all enabled items are selected
    const enabledCount = qattasToSelect.filter(q => !q.isDisabled).length;
    const allSelected = selectedIds.length === enabledCount && enabledCount > 0;

    // Calculate total amount of selected shares
    const totalAmount = useMemo(() => {
        return qattasToSelect
            .filter(q => selectedIds.includes(q.shareId))
            .reduce((sum, q) => sum + q.amount, 0);
    }, [qattasToSelect, selectedIds]);

    // Handle confirm - navigate to confirmation screen
    const handleConfirm = useCallback(() => {
        if (selectedIds.length === 0) return;

        const selectedShares = qattasToSelect
            .filter(q => selectedIds.includes(q.shareId))
            .map(q => q.originalShare);

        (navigation as any).navigate('PayMultipleConfirmation', {
            selectedShares,
            groupId,
            totalAmount,
        });
    }, [navigation, selectedIds, qattasToSelect, groupId, totalAmount]);

    return {
        qattasToSelect,
        selectedIds,
        allSelected,
        totalAmount,
        canProceed: selectedIds.length > 0,
        toggleSelection,
        toggleSelectAll,
        handleConfirm,
        qattaIcons,
    };
};
