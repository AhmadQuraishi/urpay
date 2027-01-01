import { useCallback, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserConsumerId, getUserWallets } from 'urpay/redux/redux.selectors';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { ScheduleSalaryScreens } from 'src/v2/features/musand/constants';
import { ScheduleSalaryFlowContext } from '../..';
import { useNavigation } from '@react-navigation/core';

const useController = () => {
    const userConsumerId = useSelector(getUserConsumerId);
    const userWallets = useSelector(getUserWallets);
    const ctx = useContext(ScheduleSalaryFlowContext);
    const dispatch = useDispatch();
    const navigation = useNavigation()

    const onVerificationCodeSuccess = useCallback(async (body) => {
        if (body) {
            try {
                API.setHeaderData({
                    moneygramSignature: ctx?.values?.validateToken,
                });
                const response = await API.API_Calls.Musand.addSchedulePayment(
                    ctx?.values.paySalaryDetails?.body
                )
                if (response.withError) {
                    return dispatch(
                        SetToast(API.getErrorMessage(response.errorCode), 'danger')
                    );
                }
                else {
                    ctx?.setValues({
                        currentStep: 3,
                        ...ctx?.values
                    });
                    // ctx?.goToScreen(ScheduleSalaryScreens.SUCCESS);
                    navigation.reset({
                        index: 0,
                        routes: [{ name: ScheduleSalaryScreens.SUCCESS as never }],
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