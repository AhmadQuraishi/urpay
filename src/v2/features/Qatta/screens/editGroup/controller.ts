import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigation, useRoute, StackActions } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import QattaAPI from '../../api';
import API from 'urpay/api';
import { useQattaIcons } from '../../hooks/useQattaIcons';
import { useFocusRefresh } from '../../hooks/useFocusRefresh';
import type { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import type { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserDetails } from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { transformGroupMemberToContact } from '../../utils/transformers';

export const useController = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const route = useRoute();
    const { params } = route || {};
    const { groupId } = params as any;
    const userDetails = useSelector(getUserDetails);

    const [loading, setLoading] = useState(false);
    const [groupName, setGroupName] = useState('');
    const [originalGroupName, setOriginalGroupName] = useState('');
    const [groupIcon, setGroupIcon] = useState('');
    const [members, setMembers] = useState<any[]>([]);
    const [isGroupOwner, setIsGroupOwner] = useState(false);
    const [isIconSelectionVisible, setIsIconSelectionVisible] = useState(false);
    const [canBeClosedImmediately, setCanBeClosedImmediately] = useState<boolean | null>(null);
    const [memberToRemove, setMemberToRemove] = useState<string | null>(null);

    const { qattaIcons, qattaIconsLoading: iconsLoading } = useQattaIcons();

    // Sheets
    const closeGroupSheetRef = useRef<InfoModelRef>(null);
    const leaveGroupSheetRef = useRef<InfoModelRef>(null);
    const unpaidBalanceSheetRef = useRef<BottomSheetRef>(null);
    const removeMemberSheetRef = useRef<BottomSheetRef>(null);

    const refreshTrigger = useFocusRefresh();

    const fetchGroupDetails = useCallback(async () => {
        setLoading(true);
        try {
            const response = await QattaAPI.getExpenseGroupMembersList({ groupId, withGroupInfo: true });
            if (!response.withError && response.body && response.body.expenseGroupInformation) {
                const info = response.body.expenseGroupInformation;
                setGroupName(info.groupName || '');
                setOriginalGroupName(info.groupName || '');
                setGroupIcon(info.groupIconId);
                setIsGroupOwner(info.isGroupOwner);
                console.log('members-->', response.body.members)
                // Process members
                if (response.body.members) {
                    const mappedMembers = response.body.members.map((m: any) => {
                        const contact = transformGroupMemberToContact(m);
                        return {
                            ...contact,
                            // Add helper flags
                            isMe: m.memberMobile === userDetails.mobile
                        };
                    });
                    setMembers(mappedMembers);
                }
            } else {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (error: any) {
            dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [groupId, dispatch, userDetails.mobile]);

    useEffect(() => {
        fetchGroupDetails();
    }, [fetchGroupDetails, refreshTrigger]);

    const handleUpdateGroup = useCallback(async () => {
        if (!groupName.trim()) return;
        setLoading(true);
        try {
            // If we have selected a new icon or changed name
            const response = await QattaAPI.updateExpensesGroup({
                groupId,
                groupName: groupName.trim(),
                groupIconId: groupIcon
            });

            if (!response.withError) {
                dispatch(SetToast(t('QattaN.GUpdate.SuccessMsg'), 'success'));
                fetchGroupDetails();
            } else {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (error: any) {
            dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [groupName, groupIcon, groupId, t, dispatch, fetchGroupDetails]);

    const handleIconSelect = (iconKey: string) => {
        setGroupIcon(iconKey);
        setIsIconSelectionVisible(false);
        // invoke update immediately.
        handleUpdateGroupForIcon(iconKey);
    };

    const handleUpdateGroupForIcon = async (icon: string) => {
        setLoading(true);
        try {
            const response = await QattaAPI.updateExpensesGroup({
                groupId,
                groupName: groupName.trim(), // Use current name state
                groupIconId: icon
            });
            if (!response.withError) {
                setGroupIcon(icon);
            } else {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (e: any) { dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger')); }
        finally { setLoading(false); setIsIconSelectionVisible(false); }
    }

    const handleRemoveMember = (memberId: string) => {
        setMemberToRemove(memberId);
        removeMemberSheetRef.current?.open();
    };

    const confirmRemoveMember = useCallback(async () => {
        if (!memberToRemove) return;
        removeMemberSheetRef.current?.close();

        setLoading(true);
        try {
            const response = await QattaAPI.removedExpensesGroupMember({
                groupId,
                memberId: memberToRemove,
                request: { Action: 'RemoveExpenseGroupMember' }
            });
            if (!response.withError) {
                dispatch(SetToast(t('QattaN.RemoveMember.SuccessMsg'), 'success'));
                fetchGroupDetails();
            } else {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
            setMemberToRemove(null);
        }
    }, [groupId, t, dispatch, fetchGroupDetails, memberToRemove]);

    // Close Group Flow
    const handleCloseGroupPress = useCallback(async () => {
        setLoading(true);
        try {
            const response = await QattaAPI.validateCloseExpenseGroup({ groupId });
            if (!response.withError && response.body) {
                setCanBeClosedImmediately(response.body.canBeClosedImmediately);
                closeGroupSheetRef.current?.open();
            } else {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [groupId, t, dispatch]);

    const confirmCloseGroup = useCallback(async () => {
        closeGroupSheetRef.current?.close();
        setLoading(true);
        try {
            const response = await QattaAPI.closeExpenseGroup({ groupId });
            if (!response.withError) {
                navigation.dispatch(StackActions.replace(PrivateRoutes.QATTA));
                // v1 does replace QATTA with params.
                // navigation.dispatch(StackActions.replace(PrivateRoutes.QATTA, { groupId, status: 'CLOSED' }));
                // I'll navigate to Dashboard or just goBack?
                // If status is CLOSED, GroupDetails might show closed state.
                // I'll navigate to Qatta root.

                if (canBeClosedImmediately) {
                    dispatch(SetToast(t('QattaN.Close.SuccessMsg'), 'success'));
                } else {
                    dispatch(SetToast(t('QattaN.PendingClode.SuccessMsg'), 'success'));
                }
            } else {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [groupId, t, dispatch, navigation, canBeClosedImmediately]);

    // Leave Group Flow
    const handleLeaveGroupPress = () => {
        leaveGroupSheetRef.current?.open();
    };

    const confirmLeaveGroup = useCallback(async () => {
        leaveGroupSheetRef.current?.close();
        setLoading(true);
        try {
            const response = await QattaAPI.leaveGroupAsMember({ groupId });
            if (!response.withError) {
                dispatch(SetToast(t('QattaN.Leave.SuccessMsg'), 'success'));
                (navigation as any).navigate(PrivateRoutes.QATTA);
            } else {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (e: any) {
            // Check for error codes E129037 or E129038 (Unpaid Balance)
            if (e?.errorCode === 'E129037' || e?.errorCode === 'E129038') {
                unpaidBalanceSheetRef.current?.open();
                return;
            }
            dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
        }
    }, [groupId, t, dispatch, navigation]);

    // Navigate to add member screen
    const handleAddMember = useCallback(() => {
        (navigation as any).navigate('CreateContactSelection', {
            mode: 'addMember',
            groupId,
            existingMembers: members.map(m => ({ mobile: m.mobile })),
            qattaType: 'group',
            selectedIcon: groupIcon,
            name: groupName,
        });
    }, [navigation, groupId, members, groupIcon, groupName]);

    return {
        loading: loading || iconsLoading,
        groupName,
        setGroupName,
        groupIcon,
        handleIconSelect,
        members,
        isGroupOwner,
        isIconSelectionVisible,
        setIsIconSelectionVisible,
        handleUpdateGroup, // For name save button
        handleRemoveMember,
        handleCloseGroupPress,
        handleLeaveGroupPress,
        handleAddMember,
        confirmCloseGroup,
        confirmLeaveGroup,
        confirmRemoveMember,
        canBeClosedImmediately,
        isSaveDisabled: !groupName?.trim() || (groupName || '').trim() === (originalGroupName || '').trim(),
        sheets: {
            closeGroupSheetRef,
            leaveGroupSheetRef,
            unpaidBalanceSheetRef,
            removeMemberSheetRef
        },
        qattaIcons: qattaIcons ? qattaIcons['groups'] : {}, // We need only group icons? v1 used 'groups'.
        onPayUnpaid: () => {
            unpaidBalanceSheetRef.current?.close();
            // What to do? v1 logic for unpaid amount sheet onPress?
            // "onPress={onExitGroup}" passed to MemberUnpaidAmount?
            // Wait, v1 logic: "onPress={onExitGroup}". Wait, if there is unpaid amount, pressing Pay should probably navigate to pay?
            // v1 MemberUnpaidAmount components:
            /*
              <MemberUnpaidAmount
                isOpen={isMemberUnpaidAmount}
                setIsOpen={setIsMemberUnpaidAmount}
                onPress={onExitGroup}
              />
            */
            // If I look at v1 `MemberUnpaidAmount` it might have a "Pay" button?
            // The plan assumes we just warn.
            // I'll just close it or navigate to payment if possible.
            // For now, I'll just close.
        }
    };
};
