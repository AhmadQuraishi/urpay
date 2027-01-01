import { useCallback, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserConsumerId, getUserWallets } from "urpay/redux/redux.selectors";
import { EmployeeSalaryFlowContext } from "../..";
import { MUSANED_SALARY_TYPES } from 'src/v2/features/musand/constants';
import API from 'src/api';
import { SetToast } from "urpay/redux/redux.actions";
import { EmployeeSalaryScreens } from "src/v2/features/musand/constants";
import { useNavigation } from "@react-navigation/core";


const useController = () => {
    const userConsumerId = useSelector(getUserConsumerId);
    const userWallets = useSelector(getUserWallets);
    const ctx = useContext(EmployeeSalaryFlowContext);
    const dispatch = useDispatch();
    const navigation = useNavigation()

    const createObjectFromAllInfo = () => {
        const allInfo = ctx?.values?.allInfo;

        if (!allInfo) {
            throw new Error('allInfo is undefined');
        }

        const base = {
            employerConsumerId: userConsumerId,
            sourceWalletNumber: userWallets[0].id,
            laborerPoi: {
                poiNumber: allInfo.laborerPoi?.poiNumber,
                poiType: allInfo.laborerPoi?.poiType,
            },
            laborBorder: `${allInfo.laborBorder}`,
            payrollAmount: allInfo.payrollAmount,
            salaryType: allInfo.salaryType,
            customSalaryAmount: allInfo.customSalaryAmount,
        };

        switch (allInfo.salaryType) {
            case MUSANED_SALARY_TYPES.FULL_SALARY:
                return {
                    ...base,
                    numberOfMonths: 1,
                    salaryStartDate: allInfo.salaryStartDate,
                    description: allInfo.description,
                };

            case MUSANED_SALARY_TYPES.ADVANCED_SALARY:
                return {
                    ...base,
                    numberOfMonths: allInfo.numberOfMonths,
                    salaryStartDate: allInfo.salaryStartDate,
                    salaryEndDate: allInfo.salaryEndDate,
                    description: allInfo.description,
                };

            case MUSANED_SALARY_TYPES.DEDUCTED_SALARY:
                return {
                    ...base,
                    numberOfMonths: 1,
                    salaryStartDate: allInfo.salaryStartDate,
                    deductionReason: allInfo.deductionReason,
                    amountAfterDeduction: allInfo.amountAfterDeduction,
                    description: allInfo.description,
                };

            case MUSANED_SALARY_TYPES.OTHER_SALARY:
                return {
                    ...base,
                    justification: allInfo.justification,
                    description: allInfo.description,
                };

            default:
                return undefined;
        }
    };


    const onVerificationCodeSuccess = useCallback(async (body) => {
        if (body) {
            try {
                const objectToSend = createObjectFromAllInfo();
                const response = await API.API_Calls.Musand.executeMusanedSalary(objectToSend)
                if (response.withError) {
                    return dispatch(
                        SetToast(API.getErrorMessage(response.errorCode), 'danger')
                    );
                }
                else {
                    ctx?.setValues({
                        currentStep: 3,
                        ...ctx?.values,
                        referenceNumber: response?.referenceNumber,
                        urpayReference: response?.transactionReferenceId,
                    });
                    navigation.reset({
                        index: 0,
                        routes: [{ name: EmployeeSalaryScreens.SUCCESS as never }],
                    });
                }
            } catch (e: any) {
                return dispatch(
                    SetToast(API.getErrorMessage(e.errorCode), 'danger')
                );
            }
        }
    }, [
        ctx,
        userConsumerId,
        userWallets,
        dispatch,
        SetToast,
        API.getErrorMessage,
    ]);

    return {
        onVerificationCodeSuccess
    }
}

export default useController;