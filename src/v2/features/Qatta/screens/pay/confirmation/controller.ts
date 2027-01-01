import { useCallback, useState, useRef } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'urpay/utils';
import { getUserWallets, getUserConsumerId, getUserCurrentBalance } from 'urpay/redux/redux.selectors';
import API from 'src/api';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';

export type PayConfirmationRouteParams = {
    senderData: {
        shareId: string;
        shareAmount: number;
        expenseAmount: number;
        expenseName: string;
        payToMobile: string;
        payToFirstName?: string;
        payToLastName?: string;
        payToNickName?: string;
        payToPartyProfilePicture?: string;
        payToPartyId?: string;
        payToWalletNumber?: string;
        isPayToNameMasked?: boolean;
        groupId?: string;
    };
    groupId: string;
};

export const useController = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as PayConfirmationRouteParams;

    console.log('PayConfirmationController params:', params);   

    const { senderData, groupId } = params || {};

    const userWallets = useSelector(getUserWallets);
    const consumerId = useSelector(getUserConsumerId);
    const currentBalance = useSelector(getUserCurrentBalance);
    const [isLoading, setIsLoading] = useState(false);
    const insufficientBalanceModalRef = useRef<BottomSheetRef>(null);

    // Get sender display name - use first/last name if not masked
    const getSenderName = (): string => {
        if (!senderData) return '';

        // Try nickname first
        if (senderData.payToNickName) return senderData.payToNickName;

        // Try first/last name (even if masked - API returns masked version)
        const firstName = senderData.payToFirstName || '';
        const lastName = senderData.payToLastName || '';
        if (firstName || lastName) {
            return `${firstName} ${lastName}`.trim();
        }

        // Fallback to mobile
        return senderData.payToMobile || '';
    };

    const senderName = getSenderName();
    const senderMobile = senderData?.payToMobile || '';
    const senderProfilePic = senderData?.payToPartyProfilePicture;
    const shareAmount = senderData?.shareAmount || 0;
    const expenseCreationTimestamp = senderData?.expenseCreationTimestamp || 0;

    // Handle confirm payment - validate then navigate to OTP screen
    // ScreenWithOTP will handle OTP generation internally
    const handleConfirm = useCallback(async () => {
        // Check balance
        if (currentBalance < senderData?.shareAmount) {
            insufficientBalanceModalRef.current?.open();
            return;
        }

        setIsLoading(true);

        try {
            // Step 1: Validate wallet-to-wallet transfer
            const response = await (API as any).API_Calls.Transfers.walletToWalletValidation({
                amt: parseFloat(senderData?.shareAmount?.toString() || '0'),
                consumerId: consumerId,
                currency: 'SAR',
                paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.SOCIAL_EXPENSE,
                sourceWalletNum: userWallets?.[0]?.id,
                targetWalletNum: senderData?.payToWalletNumber,
            });

            if (response?.withError) {
                setIsLoading(false);
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            setIsLoading(false);
      
            // Step 2: Navigate to OTP screen - ScreenWithOTP handles OTP generation
            (navigation as any).navigate('PayQattaOTP', {
                senderData,
                groupId,
            });
        } catch (error: any) {
            setIsLoading(false);
            dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
        }
    }, [navigation, senderData, groupId, userWallets, consumerId, currentBalance, dispatch]);

    // Handle back navigation
    const handleBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    return {
        senderName,
        senderMobile,
        senderProfilePic,
        shareAmount,
        isLoading,
        handleConfirm,
        handleBack,
        insufficientBalanceModalRef,
        expenseCreationTimestamp
    };
};
