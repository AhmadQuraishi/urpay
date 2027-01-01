import { useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { Util } from 'urpay/utils';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { INDIVIDUAL_GROUP_ID } from '../../../utils/constants';

type PayOTPRouteParams = {
    senderData: {
        shareId: string;
        shareAmount: number;
        payToPartyId: string;
        expenseName: string;
    };
    groupId: string;
};

export const useController = () => {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const route = useRoute<RouteProp<Record<string, PayOTPRouteParams>, string>>();
    const userWallets = useSelector(getUserWallets);

    const { senderData, groupId } = route.params || {};

    const purpose = Util.Constants.OTP_GENERATION_PURPOSE.SPLIT_WISE;

    // Called when OTP is validated successfully
    const onCompleteOTP = useCallback(async (otpBody: any) => {
        try {
            // Execute payment via Splitwise.getPayExpense
            const paymentInput = {
                members: [
                    {
                        payToAmount: senderData?.shareAmount,
                        payToPartyId: senderData?.payToPartyId,
                        shares: [senderData?.shareId],
                    },
                ],
                totalPayToAmount: senderData?.shareAmount,
                sourceWalletNumber: userWallets?.[0]?.id,
            };

            const payResponse = await (API as any).API_Calls.Splitwise.getPayExpense({
                groupId: groupId || INDIVIDUAL_GROUP_ID,
                input: paymentInput,
            });

            if (payResponse?.withError) {
                dispatch(SetToast(API.getErrorMessage(payResponse.errorCode), 'danger'));
                return;
            }

            const paymentStatus = payResponse?.body?.members?.[0]?.paymentStatus;

            if (paymentStatus === 'PENDING_IVR_VERIFICATION') {
                // Navigate to IVR screen
                const externalTransactionId = payResponse?.body?.members?.[0]?.externalTransactionId;

                // Clear OTP token
                (API as any).setHeaderData({ otpToken: undefined });

                navigation.navigate('PayQattaIVR', {
                    senderData,
                    groupId,
                    bulkTransactionId: payResponse?.body?.bulkTransactionId,
                    externalTransactionId,
                });
            } else if (paymentStatus === 'FAILED') {
                dispatch(
                    SetToast(
                        API.getErrorMessage(payResponse?.body?.members?.[0]?.transactionStatusCode),
                        'danger'
                    )
                );
                navigation.goBack();
            } else if (paymentStatus === 'PAID') {
                // Clear OTP token
                (API as any).setHeaderData({ otpToken: undefined });

                // Navigate to success
                navigation.navigate('PayQattaSuccess', {
                    amount: senderData?.shareAmount,
                    expenseName: senderData?.expenseName,
                });
            }
        } catch (error: any) {
            dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
        }
    }, [navigation, senderData, groupId, userWallets, dispatch]);

    const formattedAmount = Util.Functions.MoneyFormat(senderData?.shareAmount);

    return {
        onCompleteOTP,
        purpose,
        formattedAmount,
    };
};
