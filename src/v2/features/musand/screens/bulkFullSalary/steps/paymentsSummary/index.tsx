import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { BulkFullSalaryScreens, PAYMENT_STATUS } from 'src/v2/features/musand/constants';
import useController from './useController';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import ShareTransactionSheet from 'src/v2/features/musand/components/shareTransactionSheet';
import ShareableTransactionView from 'src/v2/features/musand/components/shareableTransactionView';


export type PaymentStatus = (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];

const PaymentSummary = () => {
    const viewStyle = useStyle(styles);
    const {
        ctx,
        chipsList,
        handleChipPress,
        selectedChip,
        completedEmployeesMapper,
        inCompletedEmployeesMapper,
        inCompletedTotalAmount,
        onSendAgainPressed,
        shareSheetRef,
        handleShareOption,
        transactionViewRef,
        transactionDetails,
        onCancelPress
    } = useController({ viewStyle });

    return (
        <>
            <ScreenWithScroll
                headerProps={{
                    headerLabel: { key: 'neoMusaned.PaySumm.Title' },
                    closeIndicator: 'BOTH',
                    onDismiss: onCancelPress
                }}
                footerProps={selectedChip === PAYMENT_STATUS.INCOMPLETED ? {
                    primaryButton: {
                        label: { key: 'SendAgain.Button' },
                        amount: {
                            value: inCompletedTotalAmount,
                        },
                        disabled: ctx?.states?.values?.failedPaymentsCount === 0,
                        onPress: onSendAgainPressed
                    },
                } : undefined}
                filterProps={{
                    chipsList,
                    initialIndex: selectedChip === PAYMENT_STATUS.COMPLETED ? 0 : 1,
                    onPress: handleChipPress,
                }}
            >
                <CardDetails
                    data={selectedChip === PAYMENT_STATUS.COMPLETED ? completedEmployeesMapper : inCompletedEmployeesMapper}
                    emptyViewProps={{
                        iconName: 'CloseSquare',
                        titleKey: { key: 'neoMusaned.EmptyTr.Title' },
                        subTitleKey: { key: 'neoMusaned.EmptyTr.Description' }
                    }}
                />

                <ShareTransactionSheet
                    ref={shareSheetRef}
                    onClose={() => shareSheetRef?.current?.close()}
                    onSelect={handleShareOption}
                />
            </ScreenWithScroll>
            <ShareableTransactionView
                ref={transactionViewRef}
                list={transactionDetails}
            />
        </>
    )
}

export default PaymentSummary;