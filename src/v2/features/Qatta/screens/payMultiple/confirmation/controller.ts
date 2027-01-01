import { useCallback, useState, useRef } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'urpay/utils';
import { getUserWallets, getUserCurrentBalance } from 'urpay/redux/redux.selectors';
import API from 'src/api';
import { useQattaIcons } from '../../../hooks/useQattaIcons';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';

export type PayMultipleConfirmationRouteParams = {
    selectedShares: any[];
    groupId: string;
    totalAmount: number;
};

export const useController = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as PayMultipleConfirmationRouteParams;
    const { qattaIcons } = useQattaIcons();

    const { selectedShares, groupId, totalAmount } = params || {};

    const userWallets = useSelector(getUserWallets);
    const currentBalance = useSelector(getUserCurrentBalance);
    const [isLoading, setIsLoading] = useState(false);
    const insufficientBalanceModalRef = useRef<BottomSheetRef>(null);

    // Count of qattas being paid
    const qattaCount = selectedShares?.length || 0;

    // Handle confirm payment with wallet-to-wallet bulk validation
    const handleContinue = useCallback(async () => {
        // First check balance
        if (totalAmount > currentBalance) {
            insufficientBalanceModalRef.current?.open();
            return;
        }

        setIsLoading(true);

        try {
            // Validate wallet-to-wallet transfers for each member (matching v1 logic)
            const shareData = selectedShares
                .map((item: any) => ({
                    amount: {
                        currency: 'SAR',
                        value: item.shareAmount || item.amount,
                    },
                    targetWalletNumber: item.payToWalletNumber,
                }))
                .filter((item) => item !== null);

            const request = {
                sourceWalletNumber: userWallets[0].id,
                subWalletToWalletValidateTransfers: shareData,
                transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.SOCIAL_EXPENSE,
            };

            const response = await (API as any).API_Calls.Splitwise.walletToWalletBulkValidation({ request });

            if (response.withError === true) {
                setIsLoading(false);
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            // Check validation statuses for each share
            const validatedShares = selectedShares.map((item: any, index: number) => ({
                ...item,
                statusCode: response?.body?.subWalletToWalletTransfersResponses?.[index]?.statusCode,
            }));

            // Calculate valid total (only I000000 status)
            const validTotal = validatedShares.reduce(
                (acc: number, obj: any) =>
                    obj.statusCode === 'I000000' ? acc + (obj.shareAmount || obj.amount) : acc,
                0
            );

            // If some transfers are invalid, still proceed but with warning
            const hasInvalidShares = validatedShares.some((s: any) => s.statusCode && s.statusCode !== 'I000000');

            if (hasInvalidShares) {
                dispatch(SetToast('Some payments cannot be processed', 'warning'));
            }

            if (validTotal === 0) {
                setIsLoading(false);
                dispatch(SetToast('No valid payments to process', 'danger'));
                return;
            }

            setIsLoading(false);

            // Navigate to OTP screen with validated shares (filter out invalid ones)
            const validShares = validatedShares.filter((s: any) => !s.statusCode || s.statusCode === 'I000000');

            (navigation as any).navigate('PayMultipleOTP', {
                selectedShares: validShares,
                groupId,
                totalAmount: validTotal,
                qattaCount: validShares.length,
            });
        } catch (error: any) {
            // Handle specific error code E430025 (validation not required) like v1
            if (error.errorCode === 'E430025') {
                // Skip validation and proceed with all shares
                setIsLoading(false);
                (navigation as any).navigate('PayMultipleOTP', {
                    selectedShares,
                    groupId,
                    totalAmount,
                    qattaCount: selectedShares.length,
                });
            } else {
                setIsLoading(false);
                dispatch(SetToast(API.getErrorMessage(error.errorCode, error), 'danger'));
            }
        }
    }, [selectedShares, groupId, totalAmount, currentBalance, userWallets, navigation, dispatch]);

    // Handle back navigation
    const handleBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return {
        selectedShares,
        totalAmount,
        qattaCount,
        handleContinue,
        isLoading,
        handleBack,
        qattaIcons,
        insufficientBalanceModalRef,
    };
};
