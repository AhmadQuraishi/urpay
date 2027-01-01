import { useCallback, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserConsumerId, getUserWallets } from "urpay/redux/redux.selectors";
import API from 'src/api';
import { SetToast } from "urpay/redux/redux.actions";
import { BulkFullSalaryScreens, EmployeeSalaryScreens, SalaryTransactionStatus } from "src/v2/features/musand/constants";
import { BulkFullSalaryFlowContext } from "../..";
import { Util } from "urpay/utils/index";
import { useNavigation } from "@react-navigation/core";

const useController = () => {
  const userConsumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const ctx = useContext(BulkFullSalaryFlowContext);
  const dispatch = useDispatch();
  const navigation = useNavigation()

  const onVerificationCodeSuccess = useCallback(async (body) => {
    if (body) {
      try {
        const response =
          await API.API_Calls.Musand.executeMusanedBulkSalary({
            salaryPayments: ctx?.states?.values?.bulkLabours
              ?.filter(
                (labor) =>
                  labor?.transactionStatus === SalaryTransactionStatus.SUCCESS
              )
              .map((labor) => ({
                sourceWalletNumber: userWallets[0]?.id,
                employerConsumerId: userConsumerId,
                laborerPoi: {
                  poiNumber: labor?.laborID,
                  poiType: Util.Functions.GetIDType(labor?.laborID),
                },
                laborBorder: String(labor?.laborBorder),
                laborId: String(labor?.laborID),
                payrollAmount: labor?.payrollAmt,
                // amountAfterDeduction: labor?.payrollAmt,
                description:
                  ctx?.states?.values?.allInfo?.description,
                numberOfMonths: 1,
                salaryStartDate:
                  ctx?.states.values?.allInfo?.salaryStartDate,
                salaryEndDate:
                  ctx?.states.values?.allInfo?.salaryStartDate,
                salaryType: ctx?.states.values?.allInfo?.salaryType,
                customSalaryAmount: labor?.customSalaryAmount,
              })),
          });
        if (response.successSalaryPaymentsNo === 0) {
          throw new Error('No salary payments found');
        }
        ctx?.states?.setValues({
          currentStep: 3,
          paySalaryDetails: response,
          transactionLabel: (() => {
            const successfulLabours = ctx?.states?.values.bulkLabours.filter((labour) => {
              const found = response.salaryPayments?.find(
                (salary) => salary?.laborerPoi?.poiNumber === labour?.laborID
              );
              return found?.statusCode === 'I000000';
            });

            if (!successfulLabours || successfulLabours.length === 0) return '';

            const firstName = successfulLabours[0]?.laborName || 'Employee';
            const othersCount = successfulLabours.length - 1;

            return othersCount > 0
              ? `${firstName} & ${othersCount} Employee${othersCount > 1 ? 's' : ''}` //TODO: handle it with content team
              : firstName;
          })(),
          hasFailedPayments: ctx?.states?.values?.hasFailedPayments,
          successfulPaymentsCount: response?.salaryPayments?.filter(
            (payment) => payment?.statusCode === 'I000000'
          )?.length ?? 0,
          failedPaymentsCount: ctx?.states?.values?.failedPaymentsCount,
          bulkLabours: ctx?.states?.values.bulkLabours.map((labor) => {
            const found = response?.salaryPayments?.find(
              (payment) => payment.laborerPoi?.poiNumber === labor?.laborID
            );

            return {
              ...labor,
              referenceNumber: found?.transactionReferenceId,
              transactionStatus:
                found?.statusCode === 'I000000'
                  ? SalaryTransactionStatus.SUCCESS
                  : SalaryTransactionStatus.FAILED,
            };
          }),
          // referenceNumber: response?.referenceNumber,
          urpayReference: (() => {
            const successfulLabours = ctx?.states?.values?.bulkLabours?.filter((labour) => {
              const found = response.salaryPayments?.find(
                (salary) => salary?.laborerPoi?.poiNumber === labour?.laborID
              );
              return found?.statusCode === 'I000000';
            });

            if (!successfulLabours || successfulLabours.length === 0) return '';

            return successfulLabours[0]?.transactionReferenceId;
          })(),
        });

        navigation.reset({
          index: 0,
          routes: [{ name: BulkFullSalaryScreens.SUCCESS as never }],
        });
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