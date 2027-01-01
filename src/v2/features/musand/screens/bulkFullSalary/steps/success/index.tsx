import React from 'react';
import SuccessfulCard from 'src/v2/features/musand/components/successfulCard';
import useController from './useController';

const Success = () => {
    const {
        ctx,
        onDonePress,
        onTransactionsPress,
        onAlertPress
    } = useController();

    return (
        <SuccessfulCard
            title={'neoMusaned.Summary.Title'}
            avatar={{
                text: ctx?.item?.laborName,
                size: 'medium'
            }}
            laborName={ctx?.states?.values?.transactionLabel || '-'}
            amount={{
                amount: ctx?.states?.values?.paySalaryDetails?.totalTransactionAmount
            }}
            primaryButton={{
                label: 'General.Done',
                onPress: onDonePress
            }}
            secondaryButton={{
         label: 'Share.Button',
                onPress: onTransactionsPress
            }}
            alert={ctx?.states?.values?.hasFailedPayments ? {
                label: { key: 'neoMusaned.Scheduled.Hint', interpolationMap: { value: ctx?.states?.values?.failedPaymentsCount } },
                onPress: onAlertPress
            } : undefined}
        />
    );
}

export default Success;