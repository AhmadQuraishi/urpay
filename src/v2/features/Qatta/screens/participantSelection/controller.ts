import { useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserDetails } from 'urpay/redux/redux.selectors';
import QattaAPI from '../../api';
import API from 'urpay/api';
import moment from 'moment';
import { getMemberDisplayName } from '../../utils/transformers';

export type ParticipantSelectionAction = 'sendReminder' | 'markAsSettled';

export type ParticipantSelectionRouteParams = {
    action: ParticipantSelectionAction;
    participants: any[];
    expenseId: string;
    groupId: string;
};

export type DisplayParticipant = {
    shareId: string;
    name: string;
    mobile?: string;
    amount?: number;
    profilePicture?: string;
    isDisabled?: boolean;
    disabledReason?: { key: string };
};

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as ParticipantSelectionRouteParams;
    const userDetails = useSelector(getUserDetails);

    const [submitting, setSubmitting] = useState(false);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const { action, participants, expenseId, groupId } = params || {};

    // Filter valid participants based on action type
    const validParticipantIds = useMemo(() => {
        if (!participants) return [];

        if (action === 'sendReminder') {
            // For reminders: filter UNSETTLED, not reminded today, has contact
            return participants
                .filter((p: any) =>
                    p.shareStatusCategory === 'UNSETTLED' &&
                    !moment().isSame(moment(p.lastReminderTimestamp), 'day') &&
                    (p.memberPartyId || p.memberMobile)
                )
                .map((p: any) => p.shareId);
        } else {
            // For mark as settled: all participants are valid
            return participants.map((p: any) => p.shareId);
        }
    }, [participants, action]);

    // Transform participants for display
    const displayParticipants: DisplayParticipant[] = useMemo(() => {
        if (!participants) return [];

        if (action === 'sendReminder') {
            return participants.map((p: any) => {
                const isRemindedToday = moment().isSame(moment(p.lastReminderTimestamp), 'day');
                const isSettled = p.shareStatusCategory !== 'UNSETTLED';
                const hasNoContact = !p.memberPartyId && !p.memberMobile;

                const isDisabled = isSettled || isRemindedToday || hasNoContact;
                let disabledReason: { key: string } | undefined;
                if (isSettled) disabledReason = { key: 'QattaStatus.Paid' };
                else if (isRemindedToday) disabledReason = { key: 'QattaN.AlreadyReminded' };
                else if (hasNoContact) disabledReason = { key: 'QattaN.NoContact' };

                // Build display name with fallback: nickName -> firstName + lastName -> mobile
                const displayName = p.memberNickName
                    || (p.memberFirstName && p.memberLastName
                        ? `${p.memberFirstName} ${p.memberLastName}`.trim()
                        : p.memberFirstName || p.memberLastName)
                    || p.memberMobile
                    || '';

                return {
                    shareId: p.shareId,
                    name: getMemberDisplayName(displayName, p.memberMobile === userDetails.mobile),
                    mobile: p.memberMobile,
                    profilePicture: p.memberPartyProfilePicture,
                    isDisabled,
                    disabledReason,
                };
            });
        } else {
            // For mark as settled
            return participants.map((p: any) => ({
                shareId: p.shareId,
                name: getMemberDisplayName(p.name, p.mobile === userDetails.mobile),
                mobile: p.mobile,
                amount: p.amount,
                profilePicture: p.profilePicture,
            }));
        }
    }, [participants, action, t]);

    // Toggle selection
    const toggleSelection = useCallback((shareId: string) => {
        setSelectedIds(prev =>
            prev.includes(shareId)
                ? prev.filter(id => id !== shareId)
                : [...prev, shareId]
        );
    }, []);

    // Select/Deselect all
    const toggleSelectAll = useCallback(() => {
        setSelectedIds(prev =>
            prev.length === validParticipantIds.length ? [] : [...validParticipantIds]
        );
    }, [validParticipantIds]);

    // Check if all valid are selected
    const allSelected = selectedIds.length === validParticipantIds.length && validParticipantIds.length > 0;

    // Execute action based on type
    const handleSubmit = useCallback(async () => {
        if (selectedIds.length === 0) return;

        setSubmitting(true);
        try {
            const response = action === 'sendReminder'
                ? await QattaAPI.sendExpenseReminder({
                    expenseId,
                    groupId,
                    shares: selectedIds,
                })
                : await QattaAPI.markSharesAsSettled({
                    expenseId,
                    groupId,
                    shares: selectedIds,
                });

            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            // Navigate back to details
            navigation.goBack();

            // Show success toast after navigation
            const successMessage = action === 'sendReminder'
                ? t('neopQatta.ReSent.SuccessMsg')
                : t('neopQatta.Mark.SuccessMsg');

            setTimeout(() => {
                dispatch(SetToast(successMessage, 'success'));
            }, 300);
        } catch (error: any) {
            console.error(`Failed to ${action}`, error);
            dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        } finally {
            setSubmitting(false);
        }
    }, [action, expenseId, groupId, selectedIds, dispatch, t, navigation]);

    // Name for confirmation sheet (single name or count)
    const confirmationName = useMemo(() => {
        const selectedNames = displayParticipants
            .filter(p => selectedIds.includes(p.shareId))
            .map(p => p.name);
        return selectedNames.join(', ');
    }, [selectedIds, displayParticipants]);

    // Handler for footer button
    const handleMainButtonPress = useCallback(() => {
        if (action === 'markAsSettled') {
            return 'openSheet';
        }
        handleSubmit();
        return 'submit';
    }, [action, handleSubmit]);

    return {
        action,
        displayParticipants,
        selectedIds,
        allSelected,
        submitting,
        canSubmit: selectedIds.length > 0,
        toggleSelection,
        toggleSelectAll,
        handleSubmit,
        handleMainButtonPress,
        confirmationName,
    };
};