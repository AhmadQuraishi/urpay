import React, { useState, useCallback, useRef } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/core';
import { useDispatch, useSelector } from 'react-redux';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import {
  getOptimizedContacts,
  getUserTierCode,
} from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import find from 'lodash/find';
import { isFamilyMember } from 'src/v2/features/transfers/utils/isFamilyMember';
import { useTranslation } from 'react-i18next';

export type MobileSharedParams = {
  amount: number;
  editMode?: boolean;
  fromConfirm?: boolean;
  contact?: any;
  mobile?: string;
  beneficiaryName?: string;
};

export function useController() {
  const navigation = useNavigation<any>();
  const route =
    useRoute<RouteProp<Record<string, MobileSharedParams>, string>>();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [mobileNumber, setMobileNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [pendingContact, setPendingContact] = useState<any>(null);
  const [showNonUrpayInfo, setShowNonUrpayInfo] = useState(false);

  const optimizedContacts = useSelector(getOptimizedContacts);
  const tierCode = useSelector(getUserTierCode);

  const params = route.params || {};
  const amount = params.amount;
  const editMode = params.editMode;
  const fromConfirm = params.fromConfirm;

  /**
   * Normalizes Saudi phone numbers to +966XXXXXXXX format
   * Accepts: 05XXXXXXXX, 5XXXXXXXX, 966XXXXXXXX, 00966XXXXXXXX
   * Returns: +966XXXXXXXX or empty string if invalid
   */
  const normalizeSaudiNumber = useCallback((input: string): string => {
    // Extract digits only
    const digitsOnly = input.replace(/[^0-9]/g, '');

    // Handle different input formats
    if (digitsOnly.startsWith('00966') && digitsOnly.length === 14) {
      // 00966XXXXXXXX format (14 digits) - remove leading 00 and add +
      return `+${digitsOnly.slice(2)}`;
    } else if (digitsOnly.startsWith('966') && digitsOnly.length === 12) {
      // 966XXXXXXXX format (12 digits)
      return `+${digitsOnly}`;
    } else if (digitsOnly.startsWith('05') && digitsOnly.length === 10) {
      // 05XXXXXXXX format (10 digits) - remove leading 0 and add 966
      return `+966${digitsOnly.slice(1)}`;
    } else if (digitsOnly.startsWith('5') && digitsOnly.length === 9) {
      // 5XXXXXXXX format (9 digits) - add 966
      return `+966${digitsOnly}`;
    }

    return '';
  }, []);

  // Normalize for validation
  const normalizedMobile = normalizeSaudiNumber(mobileNumber);

  // Validate Saudi phone numbers: +966XXXXXXXX format
  const isValidMobile = /^\+966\d{9}$/.test(normalizedMobile);

  const handleSubmit = useCallback(async () => {
    // Normalize the mobile number to +966XXXXXXXX format
    const normalizedMobile = normalizeSaudiNumber(mobileNumber);

    // Validate with regex: Saudi numbers in +966XXXXXXXX format
    if (!/^\+966\d{9}$/.test(normalizedMobile)) {
      dispatch(SetToast(t('W2W.Mobile.Validation.Invalid'), 'danger'));
      return;
    }

    setSubmitting(true);

    // Use normalized mobile number in +966XXXXXXXX format
    const finalMobile = normalizedMobile;
    // Extract the 9 digits after +966 and add 0 prefix for formatted display
    const formattedMobile = '0' + normalizedMobile.slice(4);

    try {
      let contactResponse: any = null;
      if (tierCode !== 'EXTERNAL_FAMILY') {
        try {
          contactResponse = await API.API_Calls.General.consumerContactsFilter2(
            {
              mobileContacts: [finalMobile],
            }
          );
        } catch (err) {}
      }

      const urPayFound =
        contactResponse && !contactResponse.withError
          ? find(contactResponse.body?.activeMobileContacts, {
              mobileNumber: finalMobile,
            })
          : undefined;
      const isURPay = !!urPayFound;

      if (urPayFound && urPayFound.productTierCode === 'EXTERNAL_FAMILY') {
        setSubmitting(false);
        dispatch(SetToast(t('W2W.Errors.TierRestriction'), 'danger'));
        return;
      }

      if (!isURPay) {
        setSubmitting(false);
        const contact = {
          mobile: finalMobile,
          formattedMobile: formattedMobile,
          isURPay: false,
        };
        if (editMode && fromConfirm) {
          setPendingContact(contact);
          setShowNonUrpayInfo(true);
        } else {
          navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT, {
            ...params,
            contact,
            mobile: contact.mobile,
            formattedMobile: contact.formattedMobile,
          });
        }
        return;
      }

      let name: string | undefined = undefined;
      if (optimizedContacts && typeof optimizedContacts === 'object') {
        name = optimizedContacts[finalMobile];
      }

      const {isKid, kid} = isFamilyMember(finalMobile);

      if (isKid) {
        setSubmitting(false);
        navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
          screen: PrivateRoutes.FAMILY_ROUTES.TOPUP_AMOUNT,
          params: {
            payload: kid,
          },
        });
        return;
      }

      const contact = {
        mobile: finalMobile,
        formattedMobile: formattedMobile,
        fullName: name || undefined,
        isURPay: true,
      };

      setSubmitting(false);

      if (editMode && fromConfirm) {
        navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.CONFIRM, {
          ...params,
          contact,
          mobile: contact.mobile,
          formattedMobile: contact.formattedMobile,
          beneficiaryName: contact.fullName,
        });
      } else {
        navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT, {
          ...params,
          contact,
          mobile: contact.mobile,
          formattedMobile: contact.formattedMobile,
          beneficiaryName: contact.fullName,
        });
      }
    } catch (e: any) {
      setSubmitting(false);
      dispatch(
        SetToast(
          e?.message ||
            API.getErrorMessage(e?.errorCode, e) ||
            'An error occurred',
          'danger'
        )
      );
    }
  }, [
    mobileNumber,
    normalizeSaudiNumber,
    navigation,
    dispatch,
    optimizedContacts,
    tierCode,
    amount,
    params,
    editMode,
    fromConfirm,
    t,
  ]);

  const handleNonUrpayContinue = useCallback(() => {
    if (!pendingContact || !amount || amount <= 0) {
      dispatch(SetToast(t('W2W.Amount.Validation.Required'), 'danger'));
      return;
    }

    requestIdleCallback(() => {
      try {
        navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.CONFIRM, {
          ...params,
          contact: pendingContact,
          mobile: pendingContact.mobile,
          formattedMobile: pendingContact.formattedMobile,
          beneficiaryName: '',
        });
        setPendingContact(null);
        setShowNonUrpayInfo(false);
      } catch (navError: any) {
        dispatch(SetToast(t('W2W.Errors.NavigationFailed'), 'danger'));
      }
    });
  }, [navigation, amount, pendingContact, dispatch, params, t]);

  const handleNonUrpayCancel = useCallback(() => {
    setPendingContact(null);
    setShowNonUrpayInfo(false);
  }, []);

  return {
    mobileNumber,
    setMobileNumber,
    handleSubmit,
    submitting,
    isValidMobile,
    showNonUrpayInfo,
    handleNonUrpayContinue,
    handleNonUrpayCancel,
  };
}
