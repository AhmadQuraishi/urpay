import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { Util } from 'urpay/utils';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { INDIVIDUAL_GROUP_ID } from '../../../utils/constants';

type PayMultipleOTPRouteParams = {
    selectedShares: any[];
    groupId: string;
    totalAmount: number;
    qattaCount: number;
};

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const route = useRoute<RouteProp<Record<string, PayMultipleOTPRouteParams>, string>>();
    const userWallets = useSelector(getUserWallets);

    const { selectedShares, groupId, totalAmount, qattaCount } = route.params || {};

    const purpose = Util.Constants.OTP_GENERATION_PURPOSE.SPLIT_WISE;

    // Called when OTP is validated successfully
    const onCompleteOTP = useCallback(async (otpBody: any) => {
        try {
            // Group shares by payToPartyId to avoid duplicate party error
            const groupedByParty = selectedShares.reduce((acc: any, share: any) => {
                const partyId = share.payToPartyId;
                if (!acc[partyId]) {
                    acc[partyId] = {
                        payToPartyId: partyId,
                        shares: [],
                        totalAmount: 0,
                    };
                }
                acc[partyId].shares.push(share.shareId || share.id);
                acc[partyId].totalAmount += (share.shareAmount || share.amount);
                return acc;
            }, {});

            // Build members array from grouped data
            const paymentMembers = Object.values(groupedByParty).map((group: any) => ({
                payToAmount: Number(group.totalAmount.toFixed(2)),
                payToPartyId: group.payToPartyId,
                shares: group.shares,
            }));

            const paymentInput = {
                members: paymentMembers,
                totalPayToAmount: Number(totalAmount.toFixed(2)),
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

            // Clear OTP token after successful API call
            (API as any).setHeaderData({ otpToken: undefined });

            // Check payment statuses
            const members = payResponse?.body?.members || [];
            const anyPending = members.some((m: any) => m.paymentStatus === 'PENDING_IVR_VERIFICATION');
            const anyFailed = members.some((m: any) => m.paymentStatus === 'FAILED');
            const allSuccessful = members.every((m: any) =>
                m.paymentStatus === 'PAID' || m.paymentStatus === 'INITIATED'
            );

            // Priority: IVR > Failed > Success
            if (anyPending) {
                // Navigate to IVR screen for verification
                const firstPendingMember = members.find((m: any) => m.paymentStatus === 'PENDING_IVR_VERIFICATION');

                navigation.navigate('PayMultipleIVR', {
                    bulkTransactionId: payResponse?.body?.bulkTransactionId,
                    externalTransactionId: firstPendingMember?.externalTransactionId,
                    totalAmount,
                    qattaCount,
                });
            } else if (anyFailed && !allSuccessful) {
                // Some or all failed
                dispatch(SetToast(t('PayMultipleRequests.Failed'), 'danger'));
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Qatta' as never }],
                });
            } else {
                // All paid or initiated successfully
                navigation.navigate('PayMultipleSuccess', {
                    totalAmount,
                    qattaCount,
                });
            }
        } catch (error: any) {
            dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
        }
    }, [navigation, selectedShares, groupId, totalAmount, qattaCount, userWallets, dispatch, t]);

    const formattedAmount = Util.Functions.MoneyFormat(totalAmount);

    return {
        onCompleteOTP,
        purpose,
        formattedAmount,
    };
};
