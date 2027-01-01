import { useState, useCallback, useMemo } from 'react';
import { useNavigation, useRoute, StackActions } from '@react-navigation/native';
import { useQattaIcons } from '../../../hooks/useQattaIcons';

export type IconSelectionRouteParams = {
    qattaType: 'single' | 'group';
    groupId?: string;
    groupName?: string;
    groupMembers?: Record<string, any>; // Pre-loaded group members for group expense flow
    // Parameters for edit flow from SplitDetails
    selectedIcon?: string;
    name?: string;
    selectedContacts?: Record<string, any>;
    amount?: number;
    splitMode?: 'equal' | 'custom';
    splitAmounts?: Record<string, string>;
    isEditMode?: boolean;
    transactionId?: string;
};

export const useController = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const params = route.params as IconSelectionRouteParams;

    const {
        qattaType = 'single',
        groupId,
        groupName,
        groupMembers,
        name,
        selectedContacts,
        amount,
        splitMode,
        splitAmounts,
        selectedIcon: initialIcon,
        isEditMode,
        transactionId,
    } = params || {};

    const defaultIcon = qattaType === 'group' ? 'people' : 'receiptItem';

    const { qattaIcons, qattaIconsLoading } = useQattaIcons();

    const [selectedIcon, setSelectedIcon] = useState<string>(initialIcon || defaultIcon);

    // Get icons based on qatta type
    const icons = useMemo(() => {
        const iconCategory = qattaType === 'group' ? 'groups' : 'individual';
        const iconsData = qattaIcons?.[iconCategory] || {};
        return Object.entries(iconsData).map(([key, svg]) => ({
            key,
            svg: svg as string,
        }));
    }, [qattaIcons, qattaType]);

    const handleIconSelect = useCallback((iconKey: string) => {
        setSelectedIcon(iconKey);
    }, []);

    const handleNext = useCallback(() => {
        // If coming from edit flow (has name, amount, etc), replace current screen with SplitDetails
        if (isEditMode && name && amount !== undefined && selectedContacts) {
            navigation.dispatch(StackActions.replace('CreateSplitDetails' as never, {
                qattaType,
                selectedIcon,
                name,
                selectedContacts,
                amount,
                amountSplitDetails: splitAmounts,
                groupId,
                transactionId,
            } as never));
        } else {
            // Normal flow: navigate to NameEntry
            (navigation as any).navigate('CreateNameEntry', {
                qattaType,
                selectedIcon,
                groupId,
                groupName,
                groupMembers,
                transactionId,
                amount,
            });
        }
    }, [navigation, qattaType, selectedIcon, groupId, groupName, groupMembers, name, selectedContacts, amount, splitAmounts, isEditMode, transactionId]);

    const isNextEnabled = useMemo(() => {
        return !!selectedIcon && !qattaIconsLoading;
    }, [selectedIcon, qattaIconsLoading]);

    return {
        qattaType,
        icons,
        selectedIcon,
        loading: qattaIconsLoading,
        isNextEnabled,
        isEditMode,
        handleIconSelect,
        handleNext,
    };
};
