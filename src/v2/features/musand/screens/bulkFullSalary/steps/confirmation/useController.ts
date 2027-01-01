import { useCallback, useContext, useMemo } from 'react';
import { BulkFullSalaryFlowContext } from '../..';
import { BulkFullSalaryScreens } from 'src/v2/features/musand/constants';
import { formatDate, getTranslatedSalaryType } from 'src/v2/features/musand/utils/utils';
import { Navigation } from 'src/v2/features/musand/types';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useController = () => {
    const ctx = useContext(BulkFullSalaryFlowContext);
    const navigation = useNavigation<Navigation>();

    const numberOfZeroPayrolls = useMemo(() => {
        return ctx?.states?.values?.zeroPayrollCount;
    }, [ctx?.states?.values?.zeroPayrollCount]);

    const hasZeroPayroll = useMemo(() => {
        return ctx?.states?.values?.hasZeroPayroll;
    }, [ctx?.states?.values?.hasZeroPayroll]);

    const salaryCardDetails = useMemo(() => {
        return [
            { id: 'transaction-type-0', title: {key: 'neoMusaned.BulkConf.Label3'}, subtitle: {key: 'neoMusaned.Type.Title'} },
            { id: 'transaction-date-1', title: {key:'neoMusaned.BulkConf.Label7'}, subtitle: formatDate(ctx?.states?.values?.allInfo?.salaryStartDate) },
            { id: 'salary-2', title: {key:'neoMusaned.BulkConf.Label4'}, subtitle: getTranslatedSalaryType(ctx?.states?.values?.allInfo?.salaryType) },
            { id: 'fees-3', title: {key:'neoMusaned.BulkConf.Label5'}, amount: ctx?.states?.values?.paySalaryDetails?.totalTransactionFees?.toLocaleString() ?? '0'},
            { id: 'vat-4', title: {key:'neoMusaned.BulkConf.Label6'}, amount: ctx?.states?.values?.paySalaryDetails?.totalTransactionVat?.toLocaleString() ?? '0'},
            { id: 'total-amount-5', title: {key:'neoMusaned.BulkConf.Label2'}, amount: ctx?.states?.values?.totalAmountToPay?.toLocaleString() ?? '0'},
        ]
    }, [ctx?.states?.values]);

    const onEditPress = useCallback(() =>
        navigation.navigate(PrivateRoutes.MUSAND.PAY_ALL_SALARIES)
        , [navigation])


    const onAlertPress = useCallback(() => {
        return ctx?.goToScreen(BulkFullSalaryScreens.ADD_SALARIES)
    }, [ctx]);

    return {
        ctx,
        salaryCardDetails,
        hasZeroPayroll,
        numberOfZeroPayrolls,
        onEditPress,
        onAlertPress
    }
}

export default useController;