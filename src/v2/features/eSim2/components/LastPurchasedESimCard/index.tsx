import React, { useCallback } from 'react';
import CellView from 'src/v2/components/molecules/cellView';
import { useController } from './controller';
import { getESimAvatarProps, getPackageDisplayName, rechargeESim } from '../../utils/functions';
import View from 'src/v2/components/atoms/view';
import { Transaction } from '../../../transactions/apis/transactions.types';

import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

interface LastPurchasedESimCardProps {
    transaction?: Transaction;
}

export const LastPurchasedESimCard: React.FC<LastPurchasedESimCardProps> = ({ transaction }) => {
    const { order, isLoading, consumptionText } = useController({ transaction });
    const navigation = useNavigation<any>();

    const handleRechargePress = useCallback(() => {
        if (!order) return;

        rechargeESim(navigation, order);
    }, [order, navigation]);

    const navigateToDetails = useCallback(() => {
        navigation.navigate(PrivateRoutes.ESIM2.ORDER_DETAILS, {
            orderReference: order?.transactionReferenceId
        });
    }, [navigation, order]);

    return (
        <View style={{ maxHeight: 113, overflow: 'hidden' }}>
            <CellView
                id={order?.transactionReferenceId ?? ''}
                onPress={navigateToDetails}
                avatar={getESimAvatarProps(order || '')}
                title={order?.packageDescription}
                //title={order?.packageName ?? ''}
                subtitle={consumptionText}
                subtitleSize='XS'
                button={{
                    id: order?.transactionReferenceId ?? '',
                    item: order,
                    label: { key: 'Recharge.Button' },
                    onPress: handleRechargePress,

                }}
                skeleton={isLoading}

            />
        </View>
    );
};
