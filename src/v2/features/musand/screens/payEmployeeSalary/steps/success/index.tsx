import React from 'react';
import SuccessfulCard from '../../../../components/successfulCard';
import ShareTransactionSheet from 'src/v2/features/musand/components/shareTransactionSheet';
import ShareableTransactionView, { ShareableTransactionViewRef } from 'src/v2/features/musand/components/shareableTransactionView';
import useController from './useController';

const Success = () => {
   const {
    ctx,
    ctxValues,
    isSchedule,
    amount,
    handleSchedulePayment,
    handlePrimaryButtonPress,
    handleSecondaryButtonPress,
    transactionViewRef,
    transactionDetails,
    shareSheetRef,
    sharePDF,
    shareImage,
    shareText
   } = useController();
   
    return (
        <>
            <SuccessfulCard
                title={'neoMusaned.Complete.Title'}
                avatar={{
                    text: ctx?.item?.laborName,
                    size: 'small'
                }}
                laborName={ctx?.item?.laborName}
                referenceNumber={ctxValues?.urpayReference}
                amount={{
                    amount: amount
                }}
                scheduelPayment={isSchedule}
                onScheduelPaymentPress={handleSchedulePayment}
                primaryButton={{
                    label: 'General.Done',
                    onPress: handlePrimaryButtonPress
                }}
                secondaryButton={{
                    label: 'Share.Button',
                    onPress: handleSecondaryButtonPress
                }}
            />
            <ShareableTransactionView
                ref={transactionViewRef}
                list={transactionDetails}
            />
            <ShareTransactionSheet
                ref={shareSheetRef}
                onClose={() => shareSheetRef?.current?.close()}
                onSelect={(option: 'pdf' | 'image' | 'text') => {
                    if (option == 'pdf') {
                        sharePDF()
                    } else if (option == 'image') {
                        shareImage();
                    } else {
                        shareText()
                    }
                }} />
        </ >
    );
};

export default Success;


