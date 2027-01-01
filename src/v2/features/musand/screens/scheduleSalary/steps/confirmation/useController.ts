import { useContext, useMemo } from 'react';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import { AppStylesV2 } from 'src/AppV2.style';
import { formatDate, formatDay, getTranslatedOtherReason, getTranslatedSalaryType } from 'src/v2/features/musand/utils/utils';
import { useNavigation } from '@react-navigation/core';
import { Navigation } from 'src/v2/features/musand/types';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { ScheduleSalaryScreens, MUSANED_SALARY_TYPES } from 'src/v2/features/musand/constants';
import moment from 'moment';
import { ScheduleSalaryFlowContext } from '../..';

const useController = ({ viewStyle }) => {
    const navigation = useNavigation<Navigation>();
    const ctx = useContext(ScheduleSalaryFlowContext);
    const info = ctx?.values?.allInfo;
    const payDetails = ctx?.values?.paySalaryDetails;

    const profileBadgeDetails: ICellViewProps[] = useMemo(() => {
        return [{
            id: ctx?.item?.laborID,
            title: ctx?.item?.laborName,
            subtitle: { key: 'neoMusaned.OtherConf.Label10', interpolationMap: { value: ctx?.item?.laborID } },
            avatar: {
                imageName: ctx?.item?.image,
                text: ctx?.item?.laborName,
                badgeIconName: ctx?.item.urpayUserFlag ? 'UrpayBadge' : undefined,
                badgeSize: 'large'
            },
            button: {
                id: 'edit-selected-employee-0',
                iconName: 'OutlinedEditPen',
                type: BUTTON_TYPES.TERTIARY_DEFAULT,
                iconFill: viewStyle.editIconColor,
                onPress: () => navigation.navigate(PRV_Routes.MUSAND.SCHEDULE_EMPLOYEES_LIST)
            }
        }]
    }, [])
    const salaryCardDetails = useMemo(() => {
        if (!info?.salaryType) return [];

        const baseFields = [
            { id: 'EmployeeSalary-0', title: { key: 'neoMusaned.ConfirmDets.Label11' }, amount: info.payrollAmount.toLocaleString() },
            { id: 'EmployeeSalary-1', title: { key: 'neoMusaned.Confirm.Label6' }, subtitle: {key: 'neoMusaned.Type.Title'} },
            { id: 'EmployeeSalary-2', title: { key: 'neoMusaned.Confirm.Label1' }, subtitle: getTranslatedSalaryType(info.salaryType) },
        ];

        const feesFields = [
            {
                id: 'EmployeeSalary-4',
                title: { key: 'neoMusaned.ConfirmDets.Label8' },
                amount: payDetails?.fees?.[0]?.feeAmount ?? payDetails?.fees?.feeAmount,
            },
            {
                id: 'EmployeeSalary-5',
                title: { key: 'neoMusaned.ConfirmDets.Label9' },
                amount: payDetails?.fees?.[0]?.vatAmount ?? payDetails?.fees?.vatAmount,
            },
        ];

        const totalSalaryField = {
            id: `EmployeeSalary-${info.salaryType === MUSANED_SALARY_TYPES.DEDUCTED_SALARY ? 8 : 6}`,
            title: { key: 'neoMusaned.Confirm.Label2' },
            amount: payDetails?.totalSalaryAmount,
        };

        if (ctx?.values?.isScheduled) {
            switch (info.salaryType) {
                case MUSANED_SALARY_TYPES.FULL_SALARY:
                    return baseFields;
                case MUSANED_SALARY_TYPES.OTHER_SALARY:
                    return [
                        ...baseFields,
                        {
                            id: 'EmployeeSalary-3',
                            title: { key: 'neoMusaned.OtherConf.Label1' },
                            subtitle: getTranslatedOtherReason(info.justification),
                        }
                    ]
            }
        }

        switch (info.salaryType) {
            case MUSANED_SALARY_TYPES.FULL_SALARY:
                return [
                    ...baseFields,
                    {
                        id: 'EmployeeSalary-3',
                        title: { key: 'neoMusaned.Confirm.Label3' },
                        subtitle: formatDate(info.salaryStartDate),
                    },
                    ...feesFields,
                    totalSalaryField,
                ];
            case MUSANED_SALARY_TYPES.OTHER_SALARY:
                return [
                    ...baseFields,
                    { id: 'EmployeeSalary-3', title: { key: 'neoMusaned.OtherConf.Label1' }, subtitle: info.justification },
                    {
                        id: 'EmployeeSalary-4',
                        title: { key: 'neoMusaned.Confirm.Label3' },
                        subtitle: formatDate(info.salaryStartDate),
                    },
                    ...feesFields,
                    totalSalaryField,
                ];

            default:
                return [];
        }
    }, [ctx?.values?.allInfo, ctx?.values?.paySalaryDetails]);

    const scheduleCardDetails = useMemo(() => {
        if (!info?.salaryType) return [];

        const baseFields = [
            { id: 'ExecutionDay-0', title: { key: 'neoMusaned.ConfirmDets.Label10' }, subtitle: formatDay(info?.executionDate) },
            { id: 'StartDate-1', title: { key: 'neoMusaned.ConfirmDets.Labela4' }, subtitle: moment(payDetails?.body?.startDate, 'DD-MM-YYYY').format('DD.MM.YYYY') },
            { id: 'EndDate-2', title: { key: 'neoMusaned.ConfirmDets.Labela6' }, subtitle: moment(payDetails?.body?.endDate, 'DD-MM-YYYY').format('DD.MM.YYYY') },
            { id: 'NumberOfMonths-3', title: { key: 'neoMusaned.ConfirmDets.Label5' }, subtitle: info?.totalMonths },
        ];

        const totalSalaryField = {
            id: 'TotalAmount-6',
            title: { key: 'neoMusaned.Confirm.Label2' },
            amount: info?.totalMonths * payDetails?.body?.amount,
        };

        switch (info.salaryType) {
            case 'FULL':
            case 'OTHERS':
                return [
                    ...baseFields,
                    totalSalaryField,
                ];
            default:
                return [];
        }
    }, [ctx?.values?.allInfo, ctx?.values?.paySalaryDetails]);

    const notesCard = useMemo(() => {
        return [
            {
                id: 'notes',
                subtitle: info?.description ?? ' ',
                button: {
                    iconName: 'OutlinedEditPen',
                    type: BUTTON_TYPES.TERTIARY_DEFAULT,
                    iconFill: AppStylesV2.content_action,
                    onPress: () => {
                        ctx?.setValues({
                            currentStep: 1,
                            canGoPrev: true,
                            canGoNext: true
                        });
                        ctx?.goToScreen(ScheduleSalaryScreens.SCHEDULE_SALARY);
                    }
                }
            }
        ]
    }, [info?.description, ctx]);

    return {
        notesCard,
        salaryCardDetails,
        scheduleCardDetails,
        ctx,
        navigation,
        profileBadgeDetails
    }
}

export default useController;