import { useState, useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserMobile, getUserFirstNameAndLastNameBasedOnLang, getUserProfilePic } from 'urpay/redux/redux.selectors';
import QattaAPI from '../../../api';
import { INDIVIDUAL_GROUP_ID } from '../../../utils/constants';

export type ConfirmationRouteParams = {
    qattaType: 'single' | 'group';
    selectedIcon: string;
    name: string;
    selectedContacts: Record<string, any>;
    amount: number;
    amountSplitDetails: Record<string, string>;
    groupId?: string; // Optional - for group qattas
    transactionId?: string;
};

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as ConfirmationRouteParams;
    const userMobile = useSelector(getUserMobile);
    const userName = useSelector(getUserFirstNameAndLastNameBasedOnLang);
    const userProfilePic = useSelector(getUserProfilePic);

    const {
        qattaType,
        selectedIcon,
        name,
        selectedContacts,
        amount,
        amountSplitDetails: initialSplitDetails,
        groupId,
        transactionId,
    } = params || {};

    const [submitting, setSubmitting] = useState(false);
    // Split amounts are now finalized from SplitDetails screen
    const splitAmounts = initialSplitDetails || {};

    // Current user info
    const currentUser = useMemo(() => ({
        mobile: userMobile,
        fullName: userName,
        profilePicture: userProfilePic,
    }), [userMobile, userName, userProfilePic]);

    // All participants (including current user)
    const allParticipants = useMemo(() => {
        // Filter out current user from contacts (to avoid duplication)
        const contactsList = Object.entries(selectedContacts || {})
            .filter(([mobile]) => mobile !== userMobile)
            .map(([mobile, contact]: [string, any]) => ({
                mobile,
                fullName: contact.fullName,
                profilePicture: contact.img || contact.profilePicture,
                isURPay: contact.isURPay,
            }));

        return [
            { ...currentUser, isCurrentUser: true, isURPay: true }, // Current user is always UrPay
            ...contactsList.map(c => ({ ...c, isCurrentUser: false })),
        ];
    }, [selectedContacts, currentUser, userMobile]);

    // Participants count (excluding current user for display)
    const participantsCount = useMemo(() => {
        // Count contacts excluding current user
        return Object.keys(selectedContacts || {}).filter(m => m !== userMobile).length;
    }, [selectedContacts, userMobile]);

    const handleConfirm = useCallback(async () => {
        try {
            setSubmitting(true);

            // Safety check: New group creation should happen in ContactSelection screen, not here
            // This is a fallback in case the flow somehow reaches this screen incorrectly
            const isCreatingNewGroup = qattaType === 'group' && !groupId;

            if (isCreatingNewGroup) {
                // This should not normally happen - groups are created in ContactSelection
                // But we handle it as a safety measure
                console.warn('Group creation reached Confirmation screen - this should happen in ContactSelection');

                const response = await QattaAPI.createOwnedExpenseGroup({
                    groupIconId: selectedIcon,
                    groupName: name,
                    members: Object.keys(selectedContacts)
                        .filter(mobile => mobile !== userMobile)
                        .map(mobile => {
                            const contact = selectedContacts[mobile];
                            return {
                                mobile,
                                nickName: contact?.fullName || contact?.name || 'Member',
                            };
                        }),
                });

                if (response.withError) {
                    // Handle duplicate group name error specifically
                    if (response.errorCode === 'E129016') {
                        dispatch(SetToast(t('QattaN.NewGroup.ErrorMsg'), 'danger'));
                        // Navigate back to name entry to allow user to change the name
                        (navigation as any).navigate('CreateNameEntry', {
                            qattaType,
                            selectedIcon,
                            initialName: name,
                            selectedContacts,
                        });
                    } else {
                        dispatch(SetToast(response.errorCode || 'Error creating group', 'danger'));
                    }
                    return;
                }

                // Navigate to the new group's details
                (navigation as any).navigate('QattaDashboard', {
                    screen: 'GroupDetails',
                    params: {
                        groupId: response.body?.groupId,
                    },
                });
            } else {
                // Normal flow: Creating an expense (either individual or within an existing group)
                const response = await QattaAPI.createNewExpense({
                    groupId: groupId || INDIVIDUAL_GROUP_ID,
                    expenseAmount: amount,
                    expenseIconId: selectedIcon,
                    expenseName: name,
                    expenseTransactionId: transactionId || undefined,
                    payToShareAmount: Number(splitAmounts[userMobile] || 0),
                    shares: Object.keys(splitAmounts)
                        .filter(mobile => {
                            if (mobile === userMobile) return false;
                            const contact = selectedContacts?.[mobile];
                            // For group members: check isSelected and isDisabled flags (V1 behavior)
                            if (contact?.isSelected !== undefined) {
                                return contact.isSelected && !contact.isDisabled;
                            }
                            return true; // For regular contacts, include them
                        })
                        .map(mobile => {
                            const contact = selectedContacts?.[mobile];
                            // For group members, use memberId; for new contacts, use memberMobile
                            if (contact?.memberId) {
                                return {
                                    shareAmount: Number(splitAmounts[mobile]),
                                    memberId: contact.memberId,
                                };
                            } else {
                                return {
                                    shareAmount: Number(splitAmounts[mobile]),
                                    memberMobile: mobile,
                                    memberNickName: contact?.fullName || 'Member',
                                };
                            }
                        }),
                });

                if (response.withError) {
                    dispatch(SetToast(response.errorCode || 'Error creating Qatta', 'danger'));
                    return;
                }

                // Navigate to success screen
                (navigation as any).navigate('CreateSuccess', {
                    name,
                    amount,
                    selectedContacts,
                });
            }
        } catch (error: any) {
            // Handle duplicate group name error in catch block as well
            if (error?.errorCode === 'E129016') {
                dispatch(SetToast(t('QattaN.NewGroup.ErrorMsg'), 'danger'));
                (navigation as any).navigate('CreateNameEntry', {
                    qattaType,
                    selectedIcon,
                    initialName: name,
                    selectedContacts,
                });
            } else {
                dispatch(SetToast(error.message || error.errorCode || 'Error creating Qatta', 'danger'));
            }
        } finally {
            setSubmitting(false);
        }
    }, [navigation, dispatch, amount, selectedIcon, name, splitAmounts, selectedContacts, userMobile, groupId, qattaType, t]);

    const canConfirm = useMemo(() => {
        return !submitting;
    }, [submitting]);

    // Navigation handlers for editing
    const handleEditName = useCallback(() => {
        (navigation as any).navigate('CreateNameEntry', {
            qattaType,
            selectedIcon,
            groupId,
            initialName: name,
            selectedContacts,
            amount,
            amountSplitDetails: splitAmounts,
            isEditMode: true,
            returnScreen: 'CreateConfirmation',
            transactionId,
        });
    }, [navigation, qattaType, selectedIcon, groupId, name, selectedContacts, amount, splitAmounts, transactionId]);

    const handleEditAmount = useCallback(() => {
        (navigation as any).navigate('CreateAmount', {
            qattaType,
            selectedIcon,
            name,
            selectedContacts,
            groupId,
            amount,
            amountSplitDetails: splitAmounts,
            isEditMode: true,
            returnScreen: 'CreateConfirmation',
            transactionId,
        });
    }, [navigation, qattaType, selectedIcon, name, selectedContacts, groupId, amount, splitAmounts, transactionId]);

    const handleEditParticipants = useCallback(() => {
        (navigation as any).navigate('CreateContactSelection', {
            qattaType,
            selectedIcon,
            name,
            selectedContacts,
            groupId,
            amount,
            amountSplitDetails: splitAmounts,
            isEditMode: true,
            returnScreen: 'CreateConfirmation',
            transactionId,
        });
    }, [navigation, qattaType, selectedIcon, name, selectedContacts, groupId, amount, splitAmounts, transactionId]);

    return {
        name,
        amount,
        allParticipants,
        participantsCount,
        splitAmounts,
        submitting,
        canConfirm,
        handleConfirm,
        handleEditName,
        handleEditAmount,
        handleEditParticipants,
    };
};
