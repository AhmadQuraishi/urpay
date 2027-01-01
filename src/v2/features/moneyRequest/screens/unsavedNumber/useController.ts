import {useNavigation} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import {getContactsList, getUserMobile, getOptimizedContacts, getUserTierCode} from 'urpay/redux/redux.selectors';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {useMoneyRequestContext} from '../../context';
import languageUtil from 'urpay/utils/languageUtil';
import find from 'lodash/find';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {FIELD_TYPES, VALIDATION_TYPES} from 'src/v2/components/organisms/formBuilder/constants';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userMobile = useSelector(getUserMobile);
  const contactsListData = useSelector(getContactsList);
  const optimizedContacts = useSelector(getOptimizedContacts);
  const tierCode = useSelector(getUserTierCode);
  const {
    setNewContact,
    setContactName,
    setContactUser,
    setSelectedContacts,
    selectedContacts,
    isEditing,
  } = useMoneyRequestContext();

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

  const formConfig: FormConfig = useMemo(
    () => ({
      id: 'unsavedNumberForm',
      sections: [
        {
          name: 'mobileSection',
          fields: [
            {
              name: 'mobile',
              label: {key: 'neopRemit.ToTran.Label1'},
              type: FIELD_TYPES.PHONE,
              placeholder: {key: 'neopRemit.ToTran.Label1'},
              required: true,
              withCountryCode: false,
              validation: [
                {
                  type: VALIDATION_TYPES.MIN_LENGTH,
                  value: 9,
                  message: {key: 'W2W.Mobile.Validation.Invalid'},
                },
                {
                  type: VALIDATION_TYPES.MAX_LENGTH,
                  value: 14,
                  message: {key: 'W2W.Mobile.Validation.Invalid'},
                },
              ],
            },
          ],
          order: 1,
        },
      ],
    }),
    []
  );

  const onSubmit = useCallback(
    async (values: {mobile: string}) => {
      const {mobile} = values;

      // Normalize the mobile number to +966XXXXXXXX format
      const normalizedMobile = normalizeSaudiNumber(mobile);

      // Validate with regex: Saudi numbers in +966XXXXXXXX format
      if (!/^\+966\d{9}$/.test(normalizedMobile)) {
        dispatch(SetToast(t('W2W.Mobile.Validation.Invalid') || t('MoneyReq.ContactName.ErrorMsg'), 'danger'));
        return;
      }

      // Check if user is trying to add themselves
      if (normalizedMobile === userMobile) {
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg2'), 'danger'));
        return;
      }

      // Check if contact already exists in contacts list
      const existingContact = contactsListData?.find(
        (element: any) => element.mobile === normalizedMobile
      );

      if (existingContact) {
        // Add existing contact directly
        setSelectedContacts({
          ...selectedContacts,
          [existingContact.mobile]: existingContact,
        });
        setContactName(existingContact?.fullName || '');
        setContactUser(existingContact);
        // Navigate to next screen based on flow
        if (isEditing) {
          navigation.goBack();
        } else {
          navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT);
        }
        return;
      }

      try {
        // Use normalized mobile number for API call
        const response =
          await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
            mobile: normalizedMobile,
          });

        if (response.withError) {
          if (Util.Functions.isRateLimitExceeded(response.errorCode)) {
            dispatch(SetToast(t('W2W.Errors.RateLimit') || t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
            return;
          }

          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        let contactResponse: any = null;
        if (tierCode !== 'EXTERNAL_FAMILY') {
          try {
            contactResponse = await API.API_Calls.General.consumerContactsFilter2({
                mobileContacts: [normalizedMobile],
              });
          } catch (err) {
            // Ignore errors
          }
        }

        const hasDisplayName = response.body?.consumer?.displayNameEn || response.body?.consumer?.displayNameAr;
        const hasActiveContacts = contactResponse?.body?.activeMobileContacts?.length > 0;
        const isURPay = hasDisplayName || hasActiveContacts;

        if (isURPay && contactResponse && !contactResponse.withError && contactResponse.body?.activeMobileContacts) {
          const urPayFound = find(contactResponse.body.activeMobileContacts, {mobileNumber: normalizedMobile});
          if (urPayFound && urPayFound.productTierCode === 'EXTERNAL_FAMILY') {
            dispatch(SetToast(t('W2W.Errors.TierRestriction'), 'danger'));
            return;
          }
        }

        // Extract the 9 digits after +966 and add 0 prefix for formatted display
        const formattedMobile = '0' + normalizedMobile.slice(4);

        let name: string | undefined = undefined;
        if (optimizedContacts && typeof optimizedContacts === 'object') {
          name = optimizedContacts[normalizedMobile];
        }

        if (!name) {
          const displayNameEn = response.body?.consumer?.displayNameEn;
          const displayNameAr = response.body?.consumer?.displayNameAr;
          if (displayNameEn || displayNameAr) {
            name = languageUtil.translate({en: displayNameEn || '', ar: displayNameAr || ''});
          }
        }

        if (isURPay) {
          // User is a URPay user
          const contact = {
            mobile: normalizedMobile,
            formattedMobile: formattedMobile,
            fullName: name || undefined,
            isURPay: true,
            userImg: response.body?.consumer?.img || response.body?.img || undefined,
            nationality: response.body?.consumer?.nationality || undefined,
          };

          setContactUser(contact);
          setContactName(name || '');

          // Store the new contact number and navigate to Enter Name screen
          setNewContact(formattedMobile);
          navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_NAME);
        } else {
          // User is not a URPay user - still allow but navigate to Enter Name
          const contact = {
            mobile: normalizedMobile,
            formattedMobile: formattedMobile,
            isURPay: false,
          };

          setContactUser(contact);
          setNewContact(formattedMobile);
          navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_NAME);
        }
      } catch (e: any) {
        if (Util.Functions.isRateLimitExceeded(e?.errorCode)) {
          dispatch(SetToast(t('W2W.Errors.RateLimit') || t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
          return;
        }
        if (e?.withError && e?.errorCode === 'E430037') {
          dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
        } else {
          dispatch(SetToast(e?.message || API.getErrorMessage(e?.errorCode, e) || 'An error occurred', 'danger'));
        }
      }
    },
    [
      userMobile,
      contactsListData,
      selectedContacts,
      setSelectedContacts,
      setNewContact,
      setContactName,
      setContactUser,
      isEditing,
      navigation,
      dispatch,
      t,
      normalizeSaudiNumber,
      optimizedContacts,
      tierCode,
    ]
  );

  return {
    formConfig,
    onSubmit,
  };
};

export default useController;
