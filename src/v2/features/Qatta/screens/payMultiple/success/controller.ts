import { useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

type PayMultipleSuccessRouteParams = {
    totalAmount: number;
    qattaCount: number;
};

export const useController = () => {
    const navigation = useNavigation();
    const route = useRoute<RouteProp<Record<string, PayMultipleSuccessRouteParams>, string>>();

    const { totalAmount, qattaCount } = route.params || {};

    const handleDone = useCallback(() => {
        // Navigate back to dashboard (pop all pay screens)
        navigation.reset({
            index: 0,
            routes: [{ name: 'Qatta' as never }],
        });
    }, [navigation]);

    return {
        totalAmount,
        qattaCount,
        handleDone,
    };
};
