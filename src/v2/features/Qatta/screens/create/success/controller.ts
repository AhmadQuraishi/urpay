import { useCallback } from 'react';
import { useNavigation, useRoute, StackActions } from '@react-navigation/native';

export type SuccessRouteParams = {
    name: string;
    amount: number;
    selectedContacts?: Record<string, any>;
};

export const useController = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const params = route.params as SuccessRouteParams;

    const { name, amount, selectedContacts } = params || {};

    const handleDone = useCallback(() => {
        navigation.dispatch(StackActions.popToTop());
        navigation.getParent()?.goBack();
    }, [navigation]);

    // Format participants display text
    const participantsText = (() => {
        if (!selectedContacts || Object.keys(selectedContacts).length === 0) {
            return '';
        }

        const contacts = Object.values(selectedContacts);
        const firstContact = contacts[0] as any;
        const remainingCount = contacts.length - 1;

        if (remainingCount === 0) {
            return firstContact?.fullName || '';
        }

        return `${firstContact?.fullName || ''} & ${remainingCount} more`;
    })();

    return {
        amount,
        participantsText,
        handleDone,
    };
};
