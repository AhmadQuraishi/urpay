import { StackActions, useNavigation } from '@react-navigation/core';
import { useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Navigation } from 'src/v2/features/musand/types';
import { BulkFullSalaryFlowContext } from '../..';
import { BulkFullSalaryScreens, PAYMENT_STATUS } from 'src/v2/features/musand/constants';
import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { useSharePDFHelper } from 'src/container/transfer/component/shareTranasaction/pdfShareHelper';
import { useShareTextHelper } from 'src/container/transfer/component/shareTranasaction/textShareHelper';
import { Util } from 'urpay/utils/index';
import { ShareableTransactionViewRef } from 'src/v2/features/musand/components/shareableTransactionView';
import languageUtil from 'urpay/utils/languageUtil';
import { useSelector } from 'react-redux';
import { getUserConsumerName } from 'urpay/redux/redux.selectors/userDetails.selector';
import { formatDate } from 'src/v2/features/musand/utils/utils';

const useController = ({ viewStyle }) => {
    const ctx = useContext(BulkFullSalaryFlowContext);
    const navigation = useNavigation<Navigation>();
    const shareSheetRef = useRef<BottomSheetRef>(null);
    const transactionViewRef = useRef<ShareableTransactionViewRef>(null);
    const userConsumerName = useSelector(getUserConsumerName);

    const [selectedChip, setSelectedChip] = useState(ctx?.states?.values?.paymentStatusChip);
    const [employee, setEmployee] = useState<any>(null);

    const bulkLabours = ctx?.states?.values?.bulkLabours;
    const paySalaryDetails = ctx?.states?.values?.paySalaryDetails;
    const salaryPayments = paySalaryDetails?.salaryPayments;

    const pdfClick = useSharePDFHelper({ urpayReference: employee?.transactionReferenceId, transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER });
    const shareTextValue = useShareTextHelper({
        isNonUrPay: false,
        transactionRequestTypeValue: Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER,
        salaryType: employee?.salaryType || 'FULL',
        referenceNumber: employee?.transactionReferenceId,
        transactionDateAndTime: salaryPayments?.salaryStartDate,
        sendAmount: employee?.customSalaryAmount ?? employee?.payrollAmt,
        receiver: employee?.laborName
    }) || '';

    const sharePDF = useCallback(async () => {
        try {
            await pdfClick();
        } catch (err) {
            console.error('Error sharing PDF for employee:', err);
        }
    }, [pdfClick]);

    const shareText = useCallback(() => {
        try {
            Util.Functions.Share(shareTextValue);
            console.log('Sharing text for employee:', shareTextValue);
        } catch (err) {
            console.error('Error sharing text for employee:', err);
        }
    }, [shareTextValue]);

    const shareImage = useCallback(async () => {
        try {
            const uri = await transactionViewRef?.current?.capture();
            if (uri) {
                Util.Functions.ShareImage('Transaction details for ' + employee?.laborName, uri, 'urpay');
            } else {
                console.error('Failed to capture image for employee:', employee?.laborName);
            }
        } catch (err) {
            console.error('Error sharing image for employee:', err);
        }
    }, [employee, transactionViewRef]);

    const transactionDetails = useMemo(() => {
        const baseDetails = [
            { id: 'receiver-name-0', label: 'neopMusaned.Summary.Label1', value: employee?.laborName || 'N/A' },
            { id: 'sender-name-1', label: 'neopMusaned.Summary.Label2', value: languageUtil.translate(userConsumerName) },
            { id: 'salary-type-3', label: 'neopMusaned.Summary.Label3', value: 'FULL' },
            { id: 'reference-number-4', label: 'neopMusaned.Summary.Label4', value: employee?.transactionReferenceId || 'N/A' },
            { id: 'transaction-start-date-5', label: 'neopMusaned.Summary.Label5', value: formatDate(salaryPayments?.salaryStartDate, 'DD.MM.YYYY - hh:mm A') },
            { id: 'total-amount-6', label: 'neopMusaned.Summary.Label6', value: employee?.customSalaryAmount?.toString() ?? employee?.payrollAmt?.toString() ?? '0' },
            { id: 'service-7', label: 'neopMusaned.ServSour.Label1', value: { key: 'neopMusaned.ServSour.Label3' } },
            { id: 'source-8', label: 'neopMusaned.ServSour.Label2', value: { key: 'neopMusaned.ServSour.Label4' } },
        ];
        return baseDetails;
    }, [employee]);

    const handleShareOption = async (option) => {
        shareSheetRef?.current?.close();
        if (option === 'pdf') {
            sharePDF();
        } else if (option === 'image') {
            shareImage();
        } else if (option === 'text') {
            shareText();
        }
    };

    const mergedLabours = useMemo(() => {
        return bulkLabours.map((labour) => {
            const matched = salaryPayments?.find(
                (employee) => employee?.laborerPoi?.poiNumber === labour?.laborID
            );
            return {
                ...labour,
                statusCode: matched?.statusCode,
                transactionReferenceId: matched?.transactionReferenceId,
                statusDescription: matched?.statusDescription,
                payrollAmt: matched?.payrollAmount ?? labour?.payrollAmt,
            };
        });
    }, [bulkLabours, salaryPayments]);

    const completedEmployeesMapper = useMemo((): ICellViewProps[] => {
        return mergedLabours
            .filter((item) => item?.statusCode === 'I000000')
            .map((item) => ({
                id: item?.laborID?.toString() || '',
                title: item?.laborName || '',
                subtitle: {
                    key: 'neoMusaned.PaySumm.Label',
                    interpolationMap: { Number: item?.transactionReferenceId },
                },
                avatar: {
                    imageName: item?.image || '',
                    size: 'small',
                    badgeIconName: item?.urpayUserFlag ? 'UrpayBadge' : undefined,
                    text: item?.laborName || '',
                },
                button: {
                    label: { key: 'Share.Button' },
                    size: 'small',
                    type: 'secondary_default',
                    appearance: 'button_small',
                    onPress: (id: any, item: any) => {
                        setEmployee(item);
                        shareSheetRef?.current?.open();
                    }
                },
                item: item
            }));
    }, [mergedLabours, employee]);

    const inCompletedEmployeesMapper = useMemo((): ICellViewProps[] => {
        if (ctx?.states?.values?.failedPaymentsCount === 0) {
            return []
        };

        return mergedLabours
            .filter((item) => item?.statusCode !== 'I000000')
            .map((item) => ({
                id: item?.laborID?.toString() || '',
                title: item?.laborName || '',
                description: item?.statusDescription || '',
                amount: item?.payrollAmt?.toString() || '0',
                amountColor: 'red',
                avatar: {
                    imageName: item?.image || '',
                    badgeIconName: item?.urpayUserFlag ? 'UrpayBadge' : undefined,
                    size: 'small',
                    text: item?.laborName || '',
                }
            }));
    }, [mergedLabours]);

    const inCompletedTotalAmount = useMemo(() => {
        if (ctx?.states?.values?.failedPaymentsCount === 0) {
            return null
        };

        return mergedLabours
            .filter((item) => item?.statusCode !== 'I000000')
            .reduce((acc, curr) => acc + (curr.payrollAmt || 0), 0);
    }, [mergedLabours]);

    const handleChipPress = useCallback((payload) => {
        setSelectedChip(payload);
    }, [setSelectedChip]);

    const chipsList: IChoiceChipProps<any>[] = useMemo(
        () => [
            {
                label: { key: 'MusanedTab.Completed', interpolationMap: { value: ctx?.states?.values?.successfulPaymentsCount } },
                payload: PAYMENT_STATUS.COMPLETED,
                selectedIcon: {
                    iconName: 'Successful',
                    iconColor: viewStyle.selectedIconColor,
                },
                unSelectedIcon: {
                    iconName: 'Successful',
                    iconColor: viewStyle.unSelectedIconColor,
                },
            },
            {
                label: { key: 'MusanedTab.Incomplete', interpolationMap: { value: ctx?.states?.values?.failedPaymentsCount } },
                payload: PAYMENT_STATUS.INCOMPLETED,
                selectedIcon: {
                    iconName: 'Fail',
                    iconColor: viewStyle.selectedIconColor,
                },
                unSelectedIcon: {
                    iconName: 'Fail',
                    iconColor: viewStyle.unSelectedIconColor,
                },
            },
        ],
        [viewStyle]
    );

    const onSendAgainPressed = useCallback(() => {
        const failedEmployees = mergedLabours.filter(
            (item) => item?.statusCode !== 'I000000'
        );
        const mappedCellViewData = failedEmployees.map((item) => ({
            id: item?.laborID?.toString() || '',
            title: item?.laborName || '',
            subtitle: item?.occupationNameEn || '',
            amount: item?.payrollAmt?.toString() || '0',
            avatar: {
                imageName: item?.image || '',
                badgeIconName: 'UrpayBadge',
                size: 'small',
                text: item?.laborName || '',
            }
        }));

        const totalAmountToPay = failedEmployees.reduce(
            (sum, item) => sum + (Number(item?.payrollAmt) || 0),
            0
        );

        ctx?.states?.setValues({
            ...ctx.states.values,
            currentStep: 1,
            totalAmountToPay,
            mappedCellViewData: mappedCellViewData,
        });

        ctx?.goToScreen(BulkFullSalaryScreens.EMPLOYEES_LIST);
    }, [ctx, mergedLabours]);

    const onCancelPress = useCallback(() => {
        const parent = navigation.getParent();
        if (parent) {
            parent.goBack();
        } else {
            navigation.dispatch(StackActions.popToTop());
        }
    }, [navigation]);

    return {
        ctx,
        navigation,
        selectedChip,
        chipsList,
        handleChipPress,
        completedEmployeesMapper,
        inCompletedEmployeesMapper,
        inCompletedTotalAmount,
        onSendAgainPressed,
        shareSheetRef,
        transactionViewRef,
        handleShareOption,
        transactionDetails,
        onCancelPress
    };
};

export default useController;
