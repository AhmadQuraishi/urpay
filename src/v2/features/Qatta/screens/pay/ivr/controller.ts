import { useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

type PayQattaIVRRouteParams = {
    senderData: {
        shareId: string;
        shareAmount: number;
        payToPartyId: string;
        expenseName: string;
    };
    groupId: string;
    bulkTransactionId: string;
    externalTransactionId: string;
};

export const useController = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<Record<string, PayQattaIVRRouteParams>, string>>();

    const { senderData, groupId, bulkTransactionId, externalTransactionId } = route.params || {};

    // Called when IVR verification succeeds
    const onSuccess = useCallback(() => {
        navigation.navigate('PayQattaSuccess', {
            amount: senderData?.shareAmount,
            expenseName: senderData?.expenseName,
        });
    }, [navigation, senderData]);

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

    // For single payment, the bulkTransactionId is also the requestId
    // We need to extract the externalTransactionId from the API response
    // For now, using bulkTransactionId as requestId (check API response structure)
    return {
        requestId: externalTransactionId, // Use externalTransactionId for IVR polling
        bulkId: bulkTransactionId,
        onSuccess,
        onFailed,
        popScreen,
    };
};
