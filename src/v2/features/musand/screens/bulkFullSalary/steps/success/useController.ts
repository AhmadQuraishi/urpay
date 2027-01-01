import { StackActions, useNavigation } from '@react-navigation/core';
import { useCallback, useContext } from 'react';
import { BulkFullSalaryFlowContext } from '../..';
import { BulkFullSalaryScreens, PAYMENT_STATUS } from 'src/v2/features/musand/constants';

const useController = () => {
    const navigation = useNavigation<any>();
    const ctx = useContext(BulkFullSalaryFlowContext);

    const onDonePress = useCallback(() => {
        const parent = navigation.getParent();
        if (parent) {
            parent.goBack();
        } else {
            navigation.dispatch(StackActions.popToTop());
        }
    }, [navigation]);

    const onTransactionsPress = useCallback(() => {
        ctx?.states?.setValues({ ...ctx?.states?.values, paymentStatusChip: PAYMENT_STATUS.COMPLETED })
        ctx?.goToScreen(BulkFullSalaryScreens.PAYMENT_SUMMARY)
    }, [ctx]);

    const onAlertPress = useCallback(() => {
        ctx?.states?.setValues({ ...ctx?.states?.values, paymentStatusChip: PAYMENT_STATUS.COMPLETED })
        ctx?.goToScreen(BulkFullSalaryScreens.PAYMENT_SUMMARY)
    }, [ctx]);

    return {
        ctx,
        onDonePress,
        onTransactionsPress,
        onAlertPress
    }
}

export default useController;