import { useState, useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { SetToast } from 'urpay/redux/redux.actions';
import QattaAPI from '../../../api';
import API from 'urpay/api';

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as any;
    const { contactData, mode, groupId, selectedContacts } = params || {};

    const [contactName, setContactName] = useState(contactData?.fullName || '');
    const [submitting, setSubmitting] = useState(false);

    const handleAdd = useCallback(async () => {
        if (!contactName || contactName.trim().length === 0) {
            dispatch(SetToast(t('QattaN.ContactName.ErrorMsg'), 'warning'));
            return;
        }

        const newContact = {
            ...contactData,
            fullName: contactName,
        };

        // Add-member (edit group) flow: commit the member immediately and return
        // to EditGroup, removing the create-flow screens from the stack so back
        // navigation does not return to ContactSelection.
        if (mode === 'addMember' && groupId) {
            const membersMap: Record<string, any> = {
                ...(selectedContacts || {}),
                [newContact.mobile]: newContact,
            };

            try {
                setSubmitting(true);
                const response = await QattaAPI.addExpenseGroupMember(groupId, {
                    members: Object.keys(membersMap).map((mobile) => ({
                        mobile,
                        nickName: membersMap[mobile].fullName,
                    })),
                });

                if (response.withError) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }

                const addedMembers = response.body?.members || [];
                const allSuccess = addedMembers.every(
                    (m: any) => m.memberCreationStatusCode === 'SUCCESS'
                );

                if (allSuccess) {
                    dispatch(SetToast(t('QattaN.NewMember.SuccessMsg'), 'success'));
                } else {
                    const failedCount = addedMembers.filter(
                        (m: any) => m.memberCreationStatusCode !== 'SUCCESS'
                    ).length;
                    dispatch(SetToast(t('QattaN.SomeMembersFailed', { count: failedCount }), 'warning'));
                }

                // Navigating to the already-mounted EditGroup pops the create-flow
                // screens; EditGroup refetches its members on focus.
                (navigation as any).navigate('EditGroup', { groupId });
            } catch (e: any) {
                dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
            } finally {
                setSubmitting(false);
            }
            return;
        }

        (navigation as any).navigate('CreateContactSelection', {
            ...params,
            newContact,
        });

    }, [contactName, contactData, mode, groupId, selectedContacts, navigation, params, dispatch, t]);

    const isAddEnabled = useMemo(() => {
        return contactName.trim().length > 0 && !submitting;
    }, [contactName, submitting]);

    return {
        contactName,
        setContactName,
        handleAdd,
        isAddEnabled
    };
};
