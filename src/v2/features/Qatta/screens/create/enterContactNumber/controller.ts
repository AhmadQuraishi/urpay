import { useState, useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { SetToast } from 'urpay/redux/redux.actions';
import { getContactsList, getUserMobile } from 'urpay/redux/redux.selectors';
import QattaAPI from '../../../api';
import API from 'src/api';
import { Util } from 'urpay/utils';

export const useController = () => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const route = useRoute();
    const params = route.params as any;

    const [mobileNumber, setMobileNumber] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // Get device contacts to check if number already exists (V1 behavior)
    const deviceContacts = useSelector(getContactsList);
    const userMobile = useSelector(getUserMobile);

    const handleNext = useCallback(async () => {
        if (!mobileNumber || mobileNumber.trim().length === 0) {
            dispatch(SetToast(t('QattaN.ContactName.ErrorMsg'), 'warning'));
            return;
        }

        // Match v1 logic: Validate raw input first
        if (!Util.Functions.ValidateMobile(mobileNumber, 'SA')) {
            dispatch(SetToast(t('QattaN.InvalidNumber'), 'warning'));
            return;
        }

        // Construct formatting like v1
        // Assumes input starts with 0 (which ValidateMobile for SA usually checks/allows)
        let cleanMobile = mobileNumber;
        if (cleanMobile.startsWith('0')) {
            cleanMobile = '+966' + cleanMobile.substring(1);
        } else if (!cleanMobile.startsWith('+966')) {
            // Fallback if they didn't enter 0 but passed validation (unlikely if SA strict)
            cleanMobile = '+966' + cleanMobile;
        }

        // Check if it's user's own number
        if (cleanMobile === userMobile) {
            dispatch(SetToast(t('QattaN.CannotAddSelf'), 'warning')); // Need appropriate key
            return;
        }

        // V1 Logic: Check if contact already exists in device contacts
        const existingContact = deviceContacts?.find((contact: any) => contact.mobile === cleanMobile);
        if (existingContact) {
            // Auto-fill from device contacts and skip to ContactSelection
            const contactData = {
                mobile: cleanMobile,
                isURPay: !!existingContact.isURPay,
                fullName: existingContact.fullName,
                firstName: existingContact.firstName,
                lastName: existingContact.lastName,
                img: existingContact.img,
            };

            (navigation as any).navigate('CreateContactSelection', {
                ...params,
                newContact: contactData,
            });
            return;
        }

        try {
            setSubmitting(true);
            const response = await QattaAPI.validateGroupMemberMobile({
                memberMobileNumber: cleanMobile,
                // For single qatta, we don't pass groupId (or pass undefined)
                // Sending '1' causes Invalid Product Tier error.
                groupId: params?.qattaType === 'group' ? params.groupId : undefined,
            });

            if (response.withError) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }

            const body = response.body as any;

            // Construct partial contact data
            const contactData = {
                mobile: cleanMobile,
                isURPay: !!(body?.memberFirstName || body?.memberLastName),
                fullName: [body?.memberFirstName, body?.memberLastName].filter(Boolean).join(' '),
                firstName: body?.memberFirstName,
                lastName: body?.memberLastName,
                img: body?.memberPartyProfilePicture,
            };

            // Navigate to name entry
            (navigation as any).navigate('CreateEnterContactName', {
                ...params,
                contactData,
            });

        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        } finally {
            setSubmitting(false);
        }
    }, [mobileNumber, deviceContacts, userMobile, dispatch, t, navigation, params]);

    const isNextEnabled = useMemo(() => {
        return mobileNumber.length > 8 && !submitting;
    }, [mobileNumber, submitting]);

    return {
        mobileNumber,
        setMobileNumber,
        handleNext,
        isNextEnabled,
        submitting
    };
};
