import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { useNavigation, useRoute, StackActions } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { getContactsList, getUserMobile } from 'urpay/redux/redux.selectors';
import { SetToast } from 'urpay/redux/redux.actions';
import { SectionListRequest, SectionListResponse } from 'src/v2/components/organisms/screenSectionList';
import QattaAPI from '../../../api';
import { Util } from 'urpay/utils';
import API from 'urpay/api';
import { INDIVIDUAL_GROUP_ID } from '../../../utils/constants';
import { distribute, createSplitRecord } from '../../../utils/splitUtils';
import { transformGroupMemberToContact } from '../../../utils/transformers';
import { LabelTranslationType } from 'src/v2/components/atoms/text';

export type ContactSelectionRouteParams = {
    qattaType: 'single' | 'group';
    selectedIcon: string;
    name: string;
    // New for addMember mode
    mode?: 'create' | 'addMember';
    groupId?: string;
    existingMembers?: Array<{ mobile: string }>;
    // Parameters for edit flow from SplitDetails
    selectedContacts?: Record<string, Contact>;
    amount?: number;
    splitMode?: 'equal' | 'custom';
    splitAmounts?: Record<string, string>;
    amountSplitDetails?: Record<string, string>;
    isEditMode?: boolean;
    returnScreen?: 'CreateSplitDetails' | 'CreateConfirmation';
    transactionId?: string;
};

export type Contact = {
    mobile: string;
    fullName: string;
    firstName?: string;
    lastName?: string;
    img?: string;
    isURPay?: boolean;
};

const MAX_CONTACTS = 20;

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as ContactSelectionRouteParams;

    const { qattaType, selectedIcon, name, mode, groupId, existingMembers, selectedContacts: initialSelectedContacts, amount, splitMode, splitAmounts, amountSplitDetails, isEditMode, returnScreen, transactionId } = params || {
        qattaType: 'single',
        selectedIcon: 'receiptItem',
        name: '',
        mode: 'create',
    };

    const deviceContacts = useSelector(getContactsList);
    const userMobile = useSelector(getUserMobile);
    const [selectedContacts, setSelectedContacts] = useState<Record<string, Contact>>(initialSelectedContacts || {});
    const [submitting, setSubmitting] = useState(false);
    // Separate from `submitting` so validating a tapped contact doesn't flicker the footer button.
    const [validatingContact, setValidatingContact] = useState(false);
    const [version, setVersion] = useState<string | undefined>(undefined);
    // Shared promise so fetchData awaits the initial device-contacts load instead of
    // rendering once with stale data and reloading again, which caused a flicker.
    const contactsFetchRef = useRef<Promise<void>>(undefined);
    const groupMembersFetchRef = useRef<Promise<Contact[]>>(undefined);
    const isInsideGroup = mode !== 'addMember' && !!groupId && groupId !== INDIVIDUAL_GROUP_ID;

    // Update selected contacts when initialSelectedContacts changes (for edit flow)
    useEffect(() => {
        if (initialSelectedContacts) {
            setSelectedContacts(initialSelectedContacts);
        }
    }, [initialSelectedContacts]);

    if (isInsideGroup && !groupMembersFetchRef.current) {
        groupMembersFetchRef.current = (async () => {
            try {
                const response = await QattaAPI.getExpenseGroupMembersList({ groupId: groupId! });
                if (response.withError) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return [];
                }
                return (response.body?.members || [])
                    .map(transformGroupMemberToContact)
                    .filter((contact: any) => contact && !contact.isDisabled && contact.mobile !== userMobile) as Contact[];
            } catch (e: any) {
                dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
                return [];
            }
        })();
    }

    // Fetch contacts from device on mount
    if (!isInsideGroup && !contactsFetchRef.current) {
        contactsFetchRef.current = (async () => {
            try {
                const isAuthorized = await Util.Functions.CheckContactsPermission(false);
                if (isAuthorized === false) {
                    const granted = await Util.Functions.CheckContactsPermission(true);
                    if (granted) {
                        await Util.SharedProcess.GetContactsList();
                    }
                } else {
                    await Util.SharedProcess.GetContactsList();
                }
            } catch (error) {
                console.error('Error fetching contacts:', error);
            }
        })();
    }

    // Handle return from Add Unsaved Contact flow
    useEffect(() => {
        const newContact = (params as any)?.newContact as Contact;
        if (!newContact) {
            return;
        }

        setSelectedContacts((items) => {
            if (items[newContact.mobile]) {
                dispatch(SetToast(t('QattaN.AlreadySelected'), 'warning'));
                return items;
            }
            dispatch(SetToast(t('QattaN.NumberAdded'), 'success'));
            return {
                ...items,
                [newContact.mobile]: newContact,
            };
        });
       
        setVersion(Date.now().toString());
        navigation.setParams({ newContact: undefined } as any);
    }, [(params as any)?.newContact, dispatch, t, navigation]);

    // fetchData function for ScreenWithSectionList
    const fetchData = useCallback(async (request?: SectionListRequest): Promise<SectionListResponse<Contact>> => {
        // Wait for the initial device-contacts load so the list renders once with final data
        await contactsFetchRef.current;

        // Filter contacts based on search query from request
        const searchQuery = request?.search?.toLowerCase() || '';

        let allContacts: Contact[] = [];

        // Add device contacts
        if (isInsideGroup) {
            allContacts = [...((await groupMembersFetchRef.current) || [])];
        } else if (deviceContacts) {
            allContacts = [...deviceContacts];
        }

        // Add manually added contacts (unsaved numbers) that aren't in device contacts
        const deviceMobiles = new Set(allContacts.map((c: Contact) => c.mobile));
        Object.values(selectedContacts).forEach((contact) => {
            if (!isInsideGroup && !deviceMobiles.has(contact.mobile)) {
                allContacts.push(contact);
            }
        });

        // Filter by search query
        if (searchQuery) {
            allContacts = allContacts.filter((contact: Contact) =>
                contact.fullName?.toLowerCase().includes(searchQuery) ||
                contact.mobile?.includes(searchQuery)
            );
        }

        // Filter out existing members if in addMember mode
        if (mode === 'addMember' && existingMembers && existingMembers.length > 0) {
            const existingMobiles = new Set(existingMembers.map(m => m.mobile));
            allContacts = allContacts.filter((contact: Contact) =>
                !existingMobiles.has(contact.mobile)
            );
        }

        return { data: allContacts as any, pagination: undefined };
    }, [deviceContacts, userMobile, selectedContacts, mode, existingMembers, isInsideGroup]);

    // Grouping function to group contacts alphabetically with URPay/non-URPay sections
    const groupingFunction = useCallback((list: Contact[]) => {
        if (!Array.isArray(list)) {
            return [];
        }

        const letterGroups: Record<string, Contact[]> = {};
        const nonURPay: Contact[] = [];

        list.forEach((item) => {
            if (item?.isURPay === false || !item?.isURPay) {
                nonURPay.push(item);
            } else {
                const letter = item?.fullName?.charAt(0)?.toUpperCase() || '#';
                if (!letterGroups[letter]) {
                    letterGroups[letter] = [];
                }
                letterGroups[letter].push(item);
            }
        });

        // Sort contacts within each group
        Object.keys(letterGroups).forEach((letter) => {
            letterGroups[letter].sort((a, b) =>
                (a.fullName || '').localeCompare(b.fullName || '')
            );
        });

        const groupedSections : { title: { key: LabelTranslationType } | string, data: Contact[] }[] = Object.keys(letterGroups)
            .sort()
            .map((letter) => ({
                title: letter,
                data: letterGroups[letter],
            }));

        if (nonURPay.length > 0) {
            // Sort non-URPay contacts
            nonURPay.sort((a, b) => (a.fullName || '').localeCompare(b.fullName || ''));
            groupedSections.push({
                title: { key: 'Urpay.Invite' },
                data: nonURPay,
            });
        }

        return groupedSections;
    }, []);

    // Toggle contact selection
    const toggleContact = useCallback(async (contact: Contact) => {
        if (validatingContact) return;
        if (selectedContacts[contact.mobile]) {
            // Remove contact
            setSelectedContacts((items) => {
                const { [contact.mobile]: removed, ...rest } = items;
                return rest;
            });
        } else {
            // Validate and add contact
            if (Object.keys(selectedContacts).length >= MAX_CONTACTS) {
                dispatch(SetToast(t('QattaN.MaxContacts.Error', { max: MAX_CONTACTS }), 'warning'));
                return;
            }

            if (isInsideGroup) {
                setSelectedContacts((items) => ({ ...items, [contact.mobile]: contact }));
                return;
            }

            try {
                setValidatingContact(true);
                const response = await QattaAPI.validateGroupMemberMobile({
                    memberMobileNumber: contact.mobile,
                    groupId: qattaType === 'single' ? INDIVIDUAL_GROUP_ID : undefined,
                });

                if (response.withError) {
                    dispatch(SetToast(response.errorCode || 'Validation error', 'danger'));
                    return;
                }

                setSelectedContacts((items) => ({
                    ...items,
                    [contact.mobile]: {
                        ...contact,
                        img: (response.body as any)?.memberPartyProfilePicture || contact.img,
                    },
                }));
            } catch (e: any) {
                if (e.errorCode === 'E129009') {
                    dispatch(SetToast(t('QattaN.Creation.ErrorMsg'), 'danger'));
                } else {
                    dispatch(SetToast(t('Common.Error'), 'danger'));
                }
            } finally {
                setValidatingContact(false);
            }
        }
    }, [selectedContacts, qattaType, dispatch, t, validatingContact, isInsideGroup]);

    // Handle adding members to existing group
    const handleAddMembers = useCallback(async () => {
        if (Object.keys(selectedContacts).length === 0) {
            dispatch(SetToast(t('QattaN.SelectContact.Error'), 'warning'));
            return;
        }

        try {
            setSubmitting(true);
            const response = await QattaAPI.addExpenseGroupMember(groupId!, {
                members: Object.keys(selectedContacts).map(mobile => ({
                    mobile,
                    nickName: selectedContacts[mobile].fullName,
                })),
            });

            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            // Check if all members were added successfully
            const members = response.body?.members || [];
            const allSuccess = members.every(
                (m: any) => m.memberCreationStatusCode === 'SUCCESS'
            );

            if (allSuccess) {
                dispatch(SetToast(t('QattaN.NewMember.SuccessMsg'), 'success'));
                navigation.goBack(); // Return to EditGroup
            } else {
                // Some members failed
                const failedCount = members.filter((m: any) => m.memberCreationStatusCode !== 'SUCCESS').length;
                dispatch(SetToast(t('QattaN.SomeMembersFailed', { count: failedCount }), 'warning'));
            }
        } catch (error: any) {
            dispatch(SetToast(error.message || t('Common.Error'), 'danger'));
        } finally {
            setSubmitting(false);
        }
    }, [selectedContacts, groupId, dispatch, t, navigation]);

    // Handle next button
    const handleNext = useCallback(async () => {
        // Route to addMembers if in addMember mode
        if (mode === 'addMember') {
            return handleAddMembers();
        }
        if (Object.keys(selectedContacts).length === 0) {
            dispatch(SetToast(t('QattaN.SelectContact.Error'), 'warning'));
            return;
        }

        if (qattaType === 'group') {
            // Create group
            try {
                setSubmitting(true);
                const response = await QattaAPI.createOwnedExpenseGroup({
                    groupIconId: selectedIcon,
                    groupName: name,
                    members: Object.keys(selectedContacts).map(mobile => ({
                        mobile,
                        nickName: selectedContacts[mobile].fullName,
                    })),
                });

                if (response.withError) {
                    if (response.errorCode === 'E129016') {
                        // Duplicate group name - navigate back to name entry (V1 behavior)
                        dispatch(SetToast(t('QattaN.NewGroup.ErrorMsg'), 'danger'));
                        (navigation as any).navigate('CreateNameEntry', {
                            qattaType,
                            selectedIcon,
                            duplicateName: true,
                        });
                    } else {
                        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    }
                    return;
                }

                dispatch(SetToast(t('QattaN.GroupCreated.Success'), 'success'));

                // Navigate to group details with groupId (V1 behavior)
                navigation.dispatch(StackActions.replace('GroupDetails' as never, {
                    groupId: response.body?.groupId,
                    groupName: name,
                } as never));
            } catch (error: any) {
                if (error?.errorCode === 'E129016') {
                    dispatch(SetToast(t('QattaN.NewGroup.ErrorMsg'), 'danger'));
                    (navigation as any).navigate('CreateNameEntry', {
                        qattaType,
                        selectedIcon,
                        duplicateName: true,
                    });
                } else {
                    dispatch(SetToast(error.message || 'Error', 'danger'));
                }
            } finally {
                setSubmitting(false);
            }
        } else {
            // Check if coming from edit flow (has amount)
            if (isEditMode && amount !== undefined) {
                const targetScreen = returnScreen || 'CreateSplitDetails';
                
                // Recalculate split amounts since participants may have changed
                const otherMembers = Object.keys(selectedContacts).filter(m => {
                    if (m === userMobile) return false;
                    const contact = selectedContacts[m] as any;
                    if (contact?.isSelected !== undefined) {
                        return contact.isSelected && !contact.isDisabled;
                    }
                    return true;
                });
                const allMembers = [userMobile, ...otherMembers];
                const splitAmountsArray = distribute(amount, allMembers.length);
                const newSplitAmounts = createSplitRecord(allMembers, splitAmountsArray);
                
                // Replace current screen with target screen with updated contacts and recalculated amounts
                navigation.dispatch(StackActions.replace(targetScreen as never, {
                    qattaType,
                    selectedIcon,
                    name,
                    selectedContacts,
                    amount,
                    amountSplitDetails: newSplitAmounts,
                    groupId,
                    transactionId,
                } as never));
            } else {
                // Normal flow: Navigate to amount screen for single qatta
                (navigation as any).navigate('CreateAmount', {
                    qattaType,
                    selectedIcon,
                    name,
                    selectedContacts,
                    transactionId,
                    amount,
                });
            }
        }
    }, [selectedContacts, qattaType, selectedIcon, name, dispatch, t, navigation, amount, splitAmounts, groupId, mode, handleAddMembers, isEditMode]);

    const isNextEnabled = useMemo(() => {
        const selectedMobiles = Object.keys(selectedContacts).filter(
            (mobile) => !isInsideGroup || mobile !== userMobile
        );
        return selectedMobiles.length > 0 && !submitting && !validatingContact;
    }, [selectedContacts, submitting, validatingContact, isInsideGroup, userMobile]);

    // Empty view props
    const emptyViewProps = useMemo(() => ({
        iconName: 'People#revamp',
        titleKey: { key: 'W2W.AllCon.Title1' },
        subTitleKey: { key: 'W2W.AllCon.Des1' },
    }), []);

    // Error view props
    const errorViewProps = useMemo(() => ({
        iconName: 'billsIssue#revamp',
        titleKey: { key: 'Common.Error' },
        subTitleKey: { key: 'Common.TryAgain' },
    }), []);

    // Handle adding unsaved number
    const handleAddUnsavedNumber = useCallback(() => {
        (navigation as any).navigate('CreateEnterContactNumber', {
            ...params,
            // Forward the current selection so it is preserved if the unsaved
            // number is committed directly from the name entry screen.
            selectedContacts,
        });
    }, [navigation, params, selectedContacts]);

    return {
        qattaType,
        mode,
        isInsideGroup,
        fetchData,
        groupingFunction,
        selectedContacts,
        submitting,
        isNextEnabled,
        isEditMode,
        version,
        emptyViewProps,
        errorViewProps,
        userMobile,

        toggleContact,
        handleNext,
        handleAddUnsavedNumber,
    };
};
