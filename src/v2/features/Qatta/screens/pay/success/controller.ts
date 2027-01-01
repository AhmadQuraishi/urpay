import { useCallback } from 'react';
import { useNavigation, useRoute, StackActions } from '@react-navigation/native';

export type PaySuccessRouteParams = {
    amount: number;
    expenseName: string;
};

export const useController = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const params = route.params as PaySuccessRouteParams;

    const { amount, expenseName } = params || {};

    const handleDone = useCallback(() => {
        // Navigate back to Qatta dashboard
        navigation.dispatch(StackActions.popToTop());
    }, [navigation]);

    return {
        amount,
        handleDone,
    };
};
