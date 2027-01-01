import { useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'src/Theme/useTheme';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import {
    getUserConsumerFirstName,
    getUserMobile,
    getUserProfilePic,
} from 'urpay/redux/redux.selectors';
import { SetToast } from 'urpay/redux/redux.actions';
import QattaAPI from '../../api';
import { useQattaStatus } from '../../hooks/useQattaStatus';
import languageUtil from 'urpay/utils/languageUtil';
import API from 'urpay/api';
import { INDIVIDUAL_GROUP_ID } from '../../utils/constants';
import { getMemberDisplayName } from '../../utils/transformers';

export type QattaDetailsRouteParams = {
    expenseId: string;
    groupId?: string;
    isReceived: boolean;
};

export type ParticipantDisplay = {
    id: string;
    shareId?: string; // For marking as settled
    name: string;
    mobile?: string;
    profilePicture?: string;
    amount: number;
    status: string;
    shareStatusCategory: string; // Added for logic checks
    statusColor: string;
    hasUrPayWallet: boolean;
};

export type PaidByInfo = {
    name: string;
    mobile?: string;
    profilePicture?: string;
    amount: number;
    date?: string;
    isCurrentUser?: boolean;
};

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as QattaDetailsRouteParams;

    const profilePic = useSelector(getUserProfilePic);
    const creatorNameRedux = useSelector(getUserConsumerFirstName);
    const creatorName = languageUtil.translate(creatorNameRedux);
    const creatorMobile = useSelector(getUserMobile);

    const [loading, setLoading] = useState(true);
    const [expenseName, setExpenseName] = useState('');
    const [totalAmount, setTotalAmount] = useState(0);
    const [paidByInfo, setPaidByInfo] = useState<PaidByInfo | null>(null);
    const [participants, setParticipants] = useState<ParticipantDisplay[]>([]);
    const [rawSentExpenseShares, setRawSentExpenseShares] = useState<any[]>([]);
    const [receivedShareData, setReceivedShareData] = useState<any>(null);
    const [canSendReminder, setCanSendReminder] = useState(false);
    const [unsettledShareIds, setUnsettledShareIds] = useState<string[]>([]);
    const [allSettled, setAllSettled] = useState(false);
    const [markingAsPaid, setMarkingAsPaid] = useState(false);
    const [rejectingShare, setRejectingShare] = useState(false);

    const { getStatusDetails } = useQattaStatus();

    const expenseId = params?.expenseId;
    const groupId = params?.groupId || INDIVIDUAL_GROUP_ID;
    const isReceived = params?.isReceived;

    // Fetch data on mount
    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            let participantsList: ParticipantDisplay[] = [];

            if (isReceived) {
                // Received Qatta details
                const response = await QattaAPI.getReceivedExpenseShares({
                    expenseId,
                    groupId,
                    invalidateCache: true,
                });

                if (response.withError) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

                    return;
                }

                // For received Qatta, body IS the share info directly (not nested in receivedExpense)
                const body = response.body;

                // Set header info
                setExpenseName(body?.expenseName || '');
                setTotalAmount(body?.expenseAmount || 0);

                // Set paid by info (who you need to pay)
                setPaidByInfo({
                    name: body?.payToFirstName + ' ' + body?.payToLastName,
                    mobile: body?.payToMobile,
                    profilePicture: body?.payToPartyProfilePicture,
                    amount: body?.payToShareAmount,
                    date: body?.expenseCreationTimestamp,
                });

                // Build participants list: current user (me) + other shares
                const myStatusDetails = getStatusDetails(body?.shareStatusCategory);

                // Add current user as first participant
                participantsList.push({
                    id: body?.shareId || 'me',
                    name: getMemberDisplayName(creatorName, true),
                    mobile: creatorMobile,
                    profilePicture: profilePic,
                    amount: body?.shareAmount || 0,
                    status: myStatusDetails.status,
                    shareStatusCategory: body?.shareStatusCategory,
                    statusColor: myStatusDetails.statusColor,
                    hasUrPayWallet: true,
                });

                // Add other shares (anonymous participants)
                const otherShares = body?.otherShares || [];
                otherShares.forEach((share: any, index: number) => {
                    const statusDetails = getStatusDetails(share?.shareStatusCategory);
                    participantsList.push({
                        id: share?.shareId || `other-${index}`,
                        name: t('QattaN.Anonymous.Label'),
                        mobile: undefined,
                        profilePicture: undefined,
                        amount: share?.shareAmount || 0,
                        status: statusDetails.status,
                        shareStatusCategory: share?.shareStatusCategory,
                        statusColor: statusDetails.statusColor,
                        hasUrPayWallet: false,
                    });
                });

                setParticipants(participantsList);
                setReceivedShareData(body);
                setAllSettled(body?.shareStatusCategory !== 'UNSETTLED');

            } else {
                // Sent Qatta details
                const response = await QattaAPI.getSentExpenseShares({
                    expenseId,
                    groupId,
                    showExpenseSummary: true,
                    invalidateCache: true,
                });

                if (response.withError) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

                    return;
                }

                const body = response.body;
                const sentExpense = body?.sentExpense;

                // Set header info
                setExpenseName(sentExpense?.expenseName || '');
                setTotalAmount(sentExpense?.expenseAmount || 0);
                setCanSendReminder(body?.canSendReminder || false);

                // Set paid by info (current user)
                setPaidByInfo({
                    name: getMemberDisplayName(creatorName, true),
                    mobile: creatorMobile,
                    profilePicture: profilePic,
                    amount: sentExpense?.payToShareAmount,
                    date: sentExpense?.expenseCreationTimestamp,
                    isCurrentUser: true,
                });

                // Transform participants
                const shares = body?.sentExpenseShares || [];
                const unsettledIds: string[] = [];

                participantsList = shares.map((participant: any, index: number) => {
                    const statusDetails = getStatusDetails(participant.shareStatusCategory);

                    if (participant.shareStatusCategory === 'UNSETTLED') {
                        unsettledIds.push(participant.shareId);
                    }

                    return {
                        id: participant.shareId || `participant-${index}`,
                        shareId: participant.shareId, // Add shareId for mark as settled
                        name: participant.memberNickName ? participant.memberNickName : participant.memberFirstName + ' ' + participant.memberLastName,
                        mobile: participant.memberMobile,
                        profilePicture: participant.memberPartyProfilePicture,
                        amount: participant.shareAmount,
                        status: statusDetails.status,
                        shareStatusCategory: participant.shareStatusCategory,
                        statusColor: statusDetails.statusColor,
                        hasUrPayWallet: !!participant.memberPartyId,
                    };
                });

                setParticipants(participantsList);
                setRawSentExpenseShares(shares);
                setUnsettledShareIds(unsettledIds);
                setAllSettled(unsettledIds.length === 0);
            }
        } catch (error: any) {
            console.error('Failed to fetch details', error);
            dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [expenseId, groupId, isReceived, dispatch, getStatusDetails, creatorName, creatorMobile, profilePic]);

    // Load data on mount and when returning from other screens (e.g., SendReminder)
    useFocusEffect(
        useCallback(() => {
            fetchData();
        }, [fetchData])
    );

    // Mark shares as settled (paid) - actual API call
    const confirmMarkAsPaid = useCallback(async () => {
        if (unsettledShareIds.length === 0) return;

        setMarkingAsPaid(true);
        try {
            const response = await QattaAPI.markSharesAsSettled({
                expenseId,
                groupId,
                shares: unsettledShareIds,
            });

            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            dispatch(SetToast(t('QattaN.WarningMsg.SuccessMsg'), 'success'));
            // Stay on page and refresh data instead of going back
            await fetchData();
        } catch (error: any) {
            console.error('Failed to mark as paid', error);
            dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        } finally {
            setMarkingAsPaid(false);
        }
    }, [expenseId, groupId, unsettledShareIds, dispatch, t, fetchData]);

    // Navigate to send reminder flow
    const handleSendReminder = useCallback(() => {
        if (!canSendReminder) return;

        (navigation as any).navigate('ParticipantSelection', {
            action: 'sendReminder',
            participants: rawSentExpenseShares,
            expenseId,
            groupId,
        });
    }, [navigation, expenseId, groupId, canSendReminder, rawSentExpenseShares]);

    // Reject received share
    const handleReject = useCallback(async () => {
        if (!receivedShareData?.shareId) return;

        setRejectingShare(true);
        try {
            const response = await QattaAPI.rejectReceivedShare({
                groupId,
                shareId: receivedShareData.shareId,
            });

            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            dispatch(SetToast(t('neopQatta.Rejected.SuccessMsg'), 'success'));
            await fetchData(); // Refresh data
        } catch (error: any) {
            console.error('Failed to reject share', error);
            dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        } finally {
            setRejectingShare(false);
        }
    }, [groupId, receivedShareData, dispatch, t, fetchData]);

    // Navigate to pay Qatta flow
    const handlePayQatta = useCallback(() => {
        if (!receivedShareData) return;

        // Check if payment is pending
        if (receivedShareData?.shareStatus === 'UNSETTLED_INITIATED') {
            dispatch(SetToast(t('QattaN.Pending.ErrorMsg'), 'danger'));
            return;
        }

        (navigation as any).navigate('PayConfirmation', {
            senderData: receivedShareData,
            groupId,
        });
    }, [navigation, receivedShareData, groupId, dispatch, t]);

    const isReceivedUnsettled = isReceived && receivedShareData?.shareStatusCategory === 'UNSETTLED';

    // Helper for view to decide whether to open sheet or navigate
    const checkMarkAsPaidAction = useCallback(() => {
        if (unsettledShareIds.length === 0) return 'none';
        if (unsettledShareIds.length > 1) {
            // Navigate to selection
            const unsettledWithData = participants.filter(p => p.shareId && p.shareStatusCategory === 'UNSETTLED');
            const unsettledParticipantsData = unsettledWithData.map(p => ({
                shareId: p.shareId!,
                name: p.name,
                mobile: p.mobile || '',
                amount: p.amount,
                profilePicture: p.profilePicture,
            }));

            (navigation as any).navigate('ParticipantSelection', {
                action: 'markAsSettled',
                participants: unsettledParticipantsData,
                expenseId,
                groupId,
            });
            return 'navigate';
        }
        return 'openSheet';
    }, [unsettledShareIds, participants, navigation, expenseId, groupId]);

    // Get name for single unsettled participant (for confirmation sheet)
    const singleUnsettledParticipantName = useMemo(() => {
        if (unsettledShareIds.length === 1) {
            // Find the participant that is unsettled
            const participant = participants.find(p => p.shareStatusCategory === 'UNSETTLED');
            return participant?.name || '';
        }
        return '';
    }, [unsettledShareIds, participants]);

    return {
        loading,
        expenseName,
        totalAmount,
        paidByInfo,
        participants,
        isReceived,
        canSendReminder,
        allSettled,
        unsettledCount: unsettledShareIds.length,
        markingAsPaid,
        singleUnsettledParticipantName,
        confirmMarkAsPaid,
        handleSendReminder,
        // Received Qatta specific
        isReceivedUnsettled,
        rejectingShare,
        handleReject,
        handlePayQatta,
        // Helper for view to decide whether to open sheet or navigate
        checkMarkAsPaidAction,
        // Navigation params for mark as settled selection
        navigation,
        expenseId,
        groupId,
    };
};
