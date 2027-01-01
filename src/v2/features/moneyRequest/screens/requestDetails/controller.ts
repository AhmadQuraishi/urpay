import {useNavigation} from '@react-navigation/native';
import {useCallback, useState, useEffect} from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useMoneyRequestContext} from '../../context';
import {Util} from 'urpay/utils';
import _ from 'lodash';
import {useSelector} from 'react-redux';
import {getContactsList} from 'urpay/redux/redux.selectors';

const useController = () => {
  const navigation = useNavigation<any>();
  const {selectedContacts, setMultiContactData, isEditing, removeContact, multiContactData} =
    useMoneyRequestContext();
  const contactsList = useSelector(getContactsList);
  const [amounts, setAmounts] = useState<Record<string, string>>({});

  // Initialize amounts from multiContactData if exists (for editing)
  useEffect(() => {
    if (multiContactData?.contacts?.length > 0) {
      const initialAmounts: Record<string, string> = {};
      multiContactData.contacts.forEach((contact) => {
        initialAmounts[contact.mobile] = contact.amount;
      });
      setAmounts(initialAmounts);
    } else {
      // Initialize with empty amounts for all selected contacts
      const initialAmounts: Record<string, string> = {};
      Object.keys(selectedContacts).forEach((mobile) => {
        const contact = selectedContacts[mobile];
        if (contact.amount) {
          initialAmounts[mobile] = contact.amount;
        }
      });
      setAmounts(initialAmounts);
    }
  }, []);

  const getContactImgAndName = useCallback(
    (mobile: string) => {
      const user = _.find(contactsList, {mobile: mobile});
      if (user) {
        return {img: user.img, name: user.fullName};
      }
      return null;
    },
    [contactsList]
  );

  const onChangeText = useCallback((value: string, mobile: string) => {
    const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
    const ENGLISH_DIGITS = '0123456789';
    const translateArabicToEnglishDigits = (arabicStr: string) => {
      return arabicStr.replace(
        /[٠١٢٣٤٥٦٧٨٩]/g,
        (char) => ENGLISH_DIGITS[ARABIC_DIGITS.indexOf(char)]
      );
    };
    const sanitizeNumberInput = (input: string) => {
      let sanitizedValue = translateArabicToEnglishDigits(input);
      sanitizedValue = sanitizedValue.replace(/[^0-9.]/g, '');

      const matched = /(\d{1,5})[^.]*((?:\.\d{0,2})?)/.exec(sanitizedValue);
      if (!matched) {
        return '';
      }

      return matched[1] + (matched[2] || '');
    };
    const finalValue = sanitizeNumberInput(value);
    setAmounts((item) => ({...item, [mobile]: finalValue}));
  }, []);

  const checkAllAmountsValid = useCallback(() => {
    if (Object.keys(selectedContacts).length === 0) {
      return false;
    }
    if (Object.keys(amounts).length === 0) {
      return false;
    }
    if (
      Object.values(amounts).length !== Object.keys(selectedContacts).length
    ) {
      return false;
    }
    return Object.values(amounts).every((item) => Number(item) >= 0.1);
  }, [amounts, selectedContacts]);

  const handleRemoveContact = useCallback(
    (mobile: string) => {
      // Remove from amounts
      setAmounts((prev) => {
        const updated = {...prev};
        delete updated[mobile];
        return updated;
      });
      // Remove from selected contacts
      removeContact(mobile);

      // If only one contact left, navigate to single contact flow
      const remainingContacts = Object.keys(selectedContacts).filter(
        (m) => m !== mobile
      );
      if (remainingContacts.length === 1) {
        navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT);
      }
    },
    [selectedContacts, removeContact, navigation]
  );

  const handleSubmit = useCallback(async () => {
    if (!checkAllAmountsValid()) {
      return;
    }

    const selectedUsersInfo = [];
    for (const mobile in amounts) {
      const contactDetails = getContactImgAndName(mobile);
      const contact = selectedContacts[mobile];
      selectedUsersInfo.push({
        mobile: mobile,
        name: contactDetails?.name || contact?.fullName || mobile,
        amount: amounts[mobile],
        currency: Util.Constants.CURRENCY,
        nationality: contact?.nationality,
      });
    }

    const total = _.sumBy(selectedUsersInfo, (x) =>
      Number(parseFloat(x.amount).toFixed(2))
    );
    const data = {contacts: selectedUsersInfo, total: total};
    setMultiContactData(data);

    // If editing, go back to confirmation
    if (isEditing) {
      navigation.navigate(PRV_Routes.MONEY_REQUEST.CONFIRMATION);
    } else {
      navigation.navigate(PRV_Routes.MONEY_REQUEST.NOTES);
    }
  }, [
    amounts,
    selectedContacts,
    checkAllAmountsValid,
    setMultiContactData,
    isEditing,
    navigation,
    getContactImgAndName,
  ]);

  return {
    amounts,
    onChangeText,
    handleSubmit,
    checkAllAmountsValid,
    handleRemoveContact,
  };
};

export default useController;
