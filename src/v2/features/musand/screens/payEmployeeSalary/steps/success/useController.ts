import { useCallback, useContext, useMemo, useRef } from 'react';
import { EmployeeSalaryFlowContext } from '../../index';
import { MUSANED_SALARY_TYPES } from 'src/v2/features/musand/constants';
import { EmployeeSalaryScreens } from 'src/v2/features/musand/constants';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { useSharePDFHelper } from 'src/container/transfer/component/shareTranasaction/pdfShareHelper';
import { useShareTextHelper } from 'src/container/transfer/component/shareTranasaction/textShareHelper';
import { Util } from 'urpay/utils/index';
import { t } from 'i18next';
import { ShareableTransactionViewRef } from 'src/v2/features/musand/components/shareableTransactionView';
import { useSelector } from 'react-redux';
import { getUserConsumerName } from 'urpay/redux/redux.selectors';
import languageUtil from 'urpay/utils/languageUtil';
import { formatDate } from 'src/v2/features/musand/utils/utils';
import { StackActions, useNavigation } from '@react-navigation/core';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';

const useController = () => {
    const navigation = useNavigation<any>();
    const ctx = useContext(EmployeeSalaryFlowContext);
    const shareSheetRef = useRef<BottomSheetRef>(null);
    const transactionViewRef = useRef<ShareableTransactionViewRef>(null);
    const userConsumerName = useSelector(getUserConsumerName);
    const ctxValues = ctx?.values;
    const allInfo = ctxValues?.allInfo;
    const amount = allInfo?.salaryType === MUSANED_SALARY_TYPES.DEDUCTED_SALARY ?
        allInfo?.amountAfterDeduction :
        allInfo?.customSalaryAmount ?? ctxValues?.paySalaryDetails?.totalTransactionAmount;

    const isSchedule = useMemo(() => {
        return allInfo?.salaryType === MUSANED_SALARY_TYPES.FULL_SALARY ||
            allInfo?.salaryType === MUSANED_SALARY_TYPES.OTHER_SALARY;
    }, [allInfo?.salaryType]);

    const pdfClick = useSharePDFHelper({ urpayReference: ctxValues?.urpayReference, transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER });
    const shareTextValue = useShareTextHelper({
        isNonUrPay: false,
        transactionRequestTypeValue: Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER,
        salaryType: allInfo?.salaryType,
        referenceNumber: ctxValues?.urpayReference,
        transactionDateAndTime: allInfo?.salaryStartDate,
        sendAmount: amount,
        receiver: ctx?.item?.laborName,
        description: allInfo?.description,
        justification: allInfo?.justification || allInfo?.deductionReason, //purpose or reason
    }) || '';


    const sharePDF = useCallback(async () => {
        try {
            shareSheetRef?.current?.close();
            await pdfClick();
        }
        catch (err) {
            console.error('Error sharing PDF:', err);
        }
    }, [pdfClick]);

    const shareText = useCallback(() => {
        try {
            shareSheetRef?.current?.close();
            Util.Functions.Share(shareTextValue);
        } catch (err) {
            console.error('Error sharing text:', err);
        }
    }, [shareTextValue]);

    const shareImage = useCallback(async () => {
        try {
            shareSheetRef?.current?.close();
            const uri = await transactionViewRef.current?.capture();
            if (uri) {
                Util.Functions.ShareImage(t('IntTransfer.ShareTrans.Hint'), uri, 'urpay');
            }
        } catch (err) {
            console.error('Error capturing image:', err);
        } finally {
            shareSheetRef?.current?.close();
        }
    }, [t]);

    const transactionDetails = useMemo(() => {
        const baseDetails = [
            { id: 'receiver-name-0', label: 'neopMusaned.Summary.Label1', value: ctx?.item?.laborName },
            { id: 'sender-name-1', label: 'neopMusaned.Summary.Label2', value: languageUtil.translate(userConsumerName) },
            { id: 'salary-type-2', label: 'neopMusaned.Summary.Label3', value: Util.Constants.MUSANED_SALARY_TYPES_TRANSLATIONS[allInfo?.salaryType] },
            { id: 'reference-number-3', label: 'neopMusaned.Summary.Label4', value: ctxValues?.urpayReference },
            { id: 'transaction-start-date-4', label: allInfo?.salaryType === MUSANED_SALARY_TYPES.ADVANCED ? 'neoMusaned.ConfirmDets.Labela4' : 'neopMusaned.Summary.Label5', value: formatDate(allInfo?.salaryStartDate, 'DD.MM.YYYY - hh:mm A') },
            { id: 'total-amount-6', label: 'neopMusaned.Summary.Label6', amount },
            { id: 'service-12', label: 'neopMusaned.ServSour.Label1', value: { key: 'neopMusaned.ServSour.Label3' } },
            { id: 'source-13', label: 'neopMusaned.ServSour.Label2', value: { key: 'neopMusaned.ServSour.Label4' } },
        ];

        if (allInfo?.salaryType === MUSANED_SALARY_TYPES.ADVANCED) {
            baseDetails.push(
                { id: 'end-date-5', label: 'neoMusaned.ConfirmDets.Labela6', value: formatDate(allInfo?.salaryStartDate) },
                { id: 'number-of-months-7', label: 'Number of months', value: allInfo?.numberOfMonths }
            );
        }

        if (allInfo?.salaryType === MUSANED_SALARY_TYPES.DEDUCTED) {
            baseDetails.push(
                { id: 'deduction-reason-8', label: 'neoMusand.DeductDet.Label7', value: allInfo?.deductionReason },
                { id: 'description-11', label: 'neopMusaned.Summary.Label6', value: allInfo?.description }
            );
        }

        if (allInfo?.salaryType === MUSANED_SALARY_TYPES.OTHER) {
            baseDetails.push(
                { id: 'justification-10', label: 'neoMusaned.OtherConf.Label1', value: allInfo?.justification },
                { id: 'description-11', label: 'neopMusaned.Summary.Label6', value: allInfo?.description }
            );
        }

        return baseDetails;
    }, [
        ctx?.item?.laborName,
        userConsumerName,
        allInfo?.salaryType,
        allInfo?.salaryStartDate,
        allInfo?.salaryEndDate,
        allInfo?.numberOfMonths,
        allInfo?.deductionReason,
        allInfo?.description,
        allInfo?.justification,
        ctxValues?.urpayReference,
        amount
    ]);

    const handleSchedulePayment = useCallback(() => {
        navigation.navigate(PRV_Routes.MUSAND.SCHEDULED_EMPLOYEE_SALARY, {
            details: { ...ctx?.item, amount, justification: allInfo?.justification, description: allInfo?.description },
            index: allInfo?.salaryType === MUSANED_SALARY_TYPES.FULL_SALARY ? 0 : 1
        })
    }, [navigation, ctx?.item, allInfo]);

    const handlePrimaryButtonPress = useCallback(() => {
        const parent = navigation.getParent();
        if (parent) {
            parent.goBack();
        } else {
            navigation.dispatch(StackActions.popToTop());
        }
    }, [navigation]);

    const handleSecondaryButtonPress = useCallback(() => {
        shareSheetRef?.current?.open();
    }, []);

    return {
        ctx,
        ctxValues,
        amount,
        handleSchedulePayment,
        handlePrimaryButtonPress,
        handleSecondaryButtonPress,
        transactionViewRef,
        transactionDetails,
        shareSheetRef,
        sharePDF,
        shareImage,
        shareText,
        isSchedule
    }
}

export default useController;