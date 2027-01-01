import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BulkFullSalaryFlowContext } from '../..';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { FIELD_TYPES } from 'src/v2/components/organisms/formBuilder/constants';
import { BulkFullSalaryScreens, MUSANED_SALARY_TYPES, SalaryTransactionStatus, SalaryType } from 'src/v2/features/musand/constants';
import { Util } from 'urpay/utils/index';
import moment from 'moment';
import API from 'src/api';
import { useDispatch, useSelector } from 'react-redux';
import { getUserConsumerId, getUserWallets } from 'urpay/redux/redux.selectors';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import {formatDate} from 'src/v2/features/musand/utils/utils';
import { DateFormats } from 'src/v2/features/musand/constants';
import { SetToast } from 'urpay/redux/redux.actions';
import { useNavigation } from '@react-navigation/core';
import { Navigation } from 'src/v2/features/musand/types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useController = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation<Navigation>();
    const ctx = useContext(BulkFullSalaryFlowContext);
    const userConsumerId = useSelector(getUserConsumerId);
    const userWallets = useSelector(getUserWallets);
    const infoModalRef = useRef<InfoModelRef>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        ctx?.states.setValues({
           ...ctx.states.values,
            currentStep: 1
        });
    }, []);

    const employeesData = useMemo(() => {
        return ctx?.states?.values?.mappedCellViewData;
    }, [ctx?.states?.values?.mappedCellViewData]);

    const totalAmountToPay = useMemo(() => {
        const data = ctx?.states?.values?.mappedCellViewData ?? [];

        const totalAmount = data.reduce((sum, item) => {
            const amount = parseFloat(item?.amount as string) || 0;
            return sum + amount;
        }, 0);
        return totalAmount
    }, [ctx?.states?.values?.mappedCellViewData]);

    const onEditPress = useCallback(() => {
        navigation.navigate(PrivateRoutes.MUSAND.PAY_ALL_SALARIES);
    }, [navigation]);

    const bulkSalaryConfig = useMemo(() => ({
        id: 'bulk-salary-form',
        layout: 'vertical',
        sections: [
            {
                name: 'bulk-salary-section',
                order: 1,
                fields: [
                    {
                        name: 'bulkfullSalaryAmount',
                        type: FIELD_TYPES.TEXT,
                        label: { key: 'neopMusaned.Summary.Label6' },
                        disabled: true,
                        required: true,
                    },
                    {
                        name: 'fullBulkNotes',
                        type: FIELD_TYPES.TEXTAREA,
                        label: { key: 'neoMusaned.BulkConf.Label1' },
                    }
                ],

            }
        ]
    }), []);

    const bulkSalaryInitialValue = useMemo(() => {
        return { bulkfullSalaryAmount: "" + totalAmountToPay || ctx?.states?.values?.totalAmountToPay || 0}
    }, [totalAmountToPay]);

    const buildMusanedSalaryPayload = useCallback(() => {

        const mappedData = ctx?.states?.values?.mappedCellViewData || [];
        const items = ctx?.states?.values?.items || [];
        const amountMap = new Map(mappedData.map((item) => [item?.id, item.amount]));
        const selectedIds = new Set(mappedData.map((item) => item?.id));
        const matchedItems = items?.filter((labor) => selectedIds.has(labor?.laborID?.toString()));

        return matchedItems.map((labor) => {
            const laborId = labor?.laborID?.toString();
            const updatedAmount = Number(amountMap.get(laborId)) || 0;

            return {
                sourceWalletNumber: userWallets[0].id,
                employerConsumerId: userConsumerId,
                laborerPoi: {
                    poiNumber: labor?.laborID,
                    poiType: Util.Functions.GetIDType(labor?.laborID),
                },
                laborBorder: String(labor?.laborBorder),
                laborId: String(labor?.laborID),
                payrollAmount: labor?.payrollAmt,
                totalSalaryAmount: updatedAmount,
                totalTransactionAmount: updatedAmount,
                description: '',
                numberOfMonths: 1,
                salaryStartDate: formatDate(moment(), DateFormats.YYMMDDHHMMSS),
                salaryEndDate: formatDate(moment(), DateFormats.YYMMDDHHMMSS),
                salaryType: MUSANED_SALARY_TYPES.FULL_SALARY,
                customSalaryAmount: updatedAmount,
            };
        });
    }, [ctx?.states?.values?.mappedCellViewData, ctx?.states?.values?.items, userWallets, userConsumerId]);

    const onConfirm = useCallback(async () => {
        try {
            setLoading(true);
            const response = await API.API_Calls.Musand.validateMusanedBulkSalary({
                salaryPayments: buildMusanedSalaryPayload(),
            });

            ctx?.states.setValues({
                ...ctx?.states?.values,
                currentStep: 2,
                bulkLabours: ctx?.states?.values?.items?.map((labor) => {
                    const matchedLabor = response?.salaryPayments?.find(
                        (payment) => payment.laborerPoi?.poiNumber === labor?.laborID
                    );
                    return {
                        ...labor,
                        transactionStatus:
                            matchedLabor?.statusCode === 'I000000'
                                ? SalaryTransactionStatus.SUCCESS
                                : SalaryTransactionStatus.FAILED,
                        customSalaryAmount: matchedLabor?.totalSalaryAmount ?? 0
                    }
                }),
                allInfo: {
                    salaryType: MUSANED_SALARY_TYPES.FULL_SALARY,
                    description: '',
                    numberOfMonths: 1,
                    salaryStartDate: formatDate(
                        moment(),
                        DateFormats.YYMMDDHHMMSS
                    ),
                },
                paySalaryDetails: response,
                totalAmountToPay: response?.totalTransactionAmount,
                hasFailedPayments: response?.salaryPayments?.some(
                    (payment) => payment.statusCode !== 'I000000'
                ) ?? false,
                failedPaymentsCount: response?.salaryPayments?.filter(
                    (payment) => payment.statusCode !== 'I000000'
                )?.length ?? 0,
                hasZeroPayroll: response?.salaryPayments?.some(
                    (payment) => payment.statusCode === 'E430019' //E660041
                ) ?? false,
                zeroPayrollCount: response?.salaryPayments?.filter(
                    (payment) => payment.statusCode === 'E430019'
                )?.length ?? 0
            });

            if (response?.salaryPayments?.some(item => item?.statusCode === 'E430019')) {
                infoModalRef?.current?.open();
            } else {
                if (response?.successSalaryPaymentsNo === 0) {
                    throw new Error('No salary payments found');
                }
                ctx?.goToScreen(BulkFullSalaryScreens.CONFIRMATION)
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [
        ctx,
        dispatch,
        infoModalRef,
        setLoading,
    ]);

    const onProceedPress = useCallback(() => {
        ctx?.goToScreen(BulkFullSalaryScreens.CONFIRMATION)
    }, [ctx]);

    return {
        ctx,
        employeesData,
        bulkSalaryConfig,
        onEditPress,
        infoModalRef,
        onConfirm,
        onProceedPress,
        bulkSalaryInitialValue,
        totalAmountToPay,
        loading
    }
}

export default useController;