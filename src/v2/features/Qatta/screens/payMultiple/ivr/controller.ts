import { useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

type PayMultipleIVRRouteParams = {
    bulkTransactionId: string;
    externalTransactionId: string;
    totalAmount: number;
    qattaCount: number;
};

export const useController = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<Record<string, PayMultipleIVRRouteParams>, string>>();

    const { bulkTransactionId, externalTransactionId, totalAmount, qattaCount } = route.params || {};

    // Called when IVR verification succeeds
    const onSuccess = useCallback(() => {
        navigation.navigate('PayMultipleSuccess', {
            totalAmount,
            qattaCount,
        });
    }, [navigation, totalAmount, qattaCount]);

    // Called when IVR verification fails
    const onFailed = useCallback(() => {
        // Navigate back to dashboard
        navigation.reset({
            index: 0,
            routes: [{ name: 'Qatta' as never }],
        });
    }, [navigation]);

    // Called when user closes IVR screen
    const popScreen = useCallback(() => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'Qatta' as never }],
        });
    }, [navigation]);

    return {
        requestId: externalTransactionId, // IVR uses externalTransactionId as requestId
        bulkId: bulkTransactionId,
        onSuccess,
        onFailed,
        popScreen,
    };
};
