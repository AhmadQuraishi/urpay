import {useNavigation} from '@react-navigation/native';
import {useCallback, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {useMoneyRequestContext} from '../../context';
import languageUtil from 'urpay/utils/languageUtil';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {
    newContact,
    contactName,
    setContactName,
    contactUser,
    setContactUser,
    addContact,
    addLocalContact,
    setNewContact,
  } = useMoneyRequestContext();

  // Fetch profile on mount (matching old AddNewNumberName behavior)
  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    if (!newContact) return;

    const finalMobile = `${Util.Constants.COUNTRY_CODE}${newContact.substring(1)}`;

    try {
      // Check if the user has URPay account
      const response = await API.API_Calls.Ediyah.getPartyIdsListByMobiles({
        mobileList: finalMobile,
        enablePrivacyRules: false
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      if (response.body?.consumers?.length > 0) {
        const consumer = response.body.consumers[0];
        if (consumer?.partyId !== undefined) {
          const name = languageUtil.translate({
            ar: consumer.nameAr,
            en: consumer.nameEn,
          });

          setContactUser({
            mobile: finalMobile,
            fullName: name,
            isURPay: true,
          });

          // Pre-fill the name if not already set
          if (!contactName) {
            setContactName(name);
          }
        }
      }
    } catch (e) {
      console.error('getPartyIdsListByMobiles error:', e);
    }
  };

  const handleNameChange = useCallback(
    (name: string) => {
      setContactName(name);
    },
    [setContactName]
  );

  const handleSubmit = useCallback(() => {
    if (!contactName?.trim() || contactName.trim().length === 0) {
      return;
    }

    const phoneNumber = `${Util.Constants.COUNTRY_CODE}${newContact.substring(1)}`;
    const firstName = contactName.split(' ').slice(0, -1).join(' ') || contactName;
    const lastName = contactName.split(' ').slice(-1).join(' ') || '';

    // Create contact data matching old implementation
    const contactData = {
      fullName: contactName,
      firstName,
      lastName,
      letterThum: '',
      mobile: phoneNumber,
      mobileLabel: '',
      email: [],
      img: '',
      isURPay: contactUser?.isURPay || true,
      tier: '',
      nationality: '',
    };

    // Add to selected contacts
    addContact(contactData);

    // Add to local contacts list
    addLocalContact(contactData);

    // Clear the new contact state
    setNewContact('');
    setContactName('');
    setContactUser(null);

    // Navigate back to contact selection (matching old flow)
    navigation.navigate(PRV_Routes.MONEY_REQUEST.CONTACT_SELECTION);
  }, [
    contactName,
    newContact,
    contactUser,
    addContact,
    addLocalContact,
    setNewContact,
    setContactName,
    setContactUser,
    navigation,
  ]);

  return {
    contactName,
    handleNameChange,
    handleSubmit,
    loading: false,
    contactUser,
    newContact,
  };
};

export default useController;
