import { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigation, useRoute, StackActions } from '@react-navigation/native';
import { useQattaIcons } from '../../../hooks/useQattaIcons';

export type NameEntryRouteParams = {
    qattaType: 'single' | 'group';
    selectedIcon: string;
    groupId?: string;
    groupName?: string;
    groupMembers?: Record<string, any>; // Pre-loaded group members for group flow
    // Parameters for edit flow from SplitDetails
    initialName?: string;
    selectedContacts?: Record<string, any>;
    amount?: number;
    splitMode?: 'equal' | 'custom';
    splitAmounts?: Record<string, string>;
    amountSplitDetails?: Record<string, string>;
    isEditMode?: boolean;
    returnScreen?: 'CreateSplitDetails' | 'CreateConfirmation';
    transactionId?: string;
};

export const useController = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const params = route.params as NameEntryRouteParams;

    const {
        qattaType,
        selectedIcon,
        groupId,
        groupMembers,
        initialName,
        selectedContacts,
        amount,
        splitMode,
        splitAmounts,
        amountSplitDetails,
        isEditMode,
        returnScreen,
        transactionId,
    } = params || { qattaType: 'single', selectedIcon: 'receiptItem' };

    const { qattaIcons } = useQattaIcons();

    const [name, setName] = useState<string>(initialName || '');

    // Update name when initialName changes (for edit flow)
    useEffect(() => {
        if (initialName !== undefined) {
            setName(initialName);
        }
    }, [initialName]);

    // Get the SVG for the selected icon
    const selectedIconSvg = useMemo(() => {
        const iconCategory = qattaType === 'group' ? 'groups' : 'individual';
        return qattaIcons?.[iconCategory]?.[selectedIcon] || '';
    }, [qattaIcons, qattaType, selectedIcon]);

    const handleNameChange = useCallback((text: string) => {
        setName(text);
    }, []);

    const handleEditIcon = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    const handleNext = useCallback(() => {
        // Check if coming from edit flow (has amount)
        if (isEditMode && amount !== undefined && selectedContacts) {
            const targetScreen = returnScreen || 'CreateSplitDetails';
            const finalSplitAmounts = amountSplitDetails || splitAmounts;
            // Replace current screen with target screen with updated name
            navigation.dispatch(StackActions.replace(targetScreen as never, {
                qattaType,
                selectedIcon,
                name: name.trim(),
                selectedContacts,
                amount,
                amountSplitDetails: finalSplitAmounts,
                groupId,
                transactionId,
            } as never));
        } else if (groupId && groupMembers) {
            // Creating expense within an existing group
            // Skip contact selection - go directly to amount with group members
            (navigation as any).navigate('CreateAmount', {
                qattaType: 'single',
                selectedIcon,
                name: name.trim(),
                selectedContacts: groupMembers,
                groupId,
                transactionId,
                amount,
            });
        } else {
            // Normal flow - go to contact selection
            (navigation as any).navigate('CreateContactSelection', {
                qattaType,
                selectedIcon,
                name: name.trim(),
                transactionId,
                amount,
            });
        }
    }, [navigation, qattaType, selectedIcon, name, groupId, groupMembers, amount, selectedContacts, splitAmounts, isEditMode, transactionId]);

    const isNextEnabled = useMemo(() => {
        return name.trim().length > 0;
    }, [name]);

    return {
        qattaType,
        selectedIcon,
        selectedIconSvg,
        name,
        isNextEnabled,
        isEditMode,
        handleNameChange,
        handleEditIcon,
        handleNext,
    };
};
