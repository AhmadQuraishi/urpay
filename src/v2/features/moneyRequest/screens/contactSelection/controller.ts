import {useNavigation} from '@react-navigation/native';
import {useCallback, useState, useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import {getContactsList, getUserMobile} from 'urpay/redux/redux.selectors';
import _ from 'lodash';
import type {ContactType} from '../../types';
import {
  Section,
  SectionListRequest,
  SectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import {useMoneyRequestContext} from '../../context';
import * as Permissions from 'react-native-permissions';
import {Platform} from 'react-native';
import {urpayPermission} from 'urpay/utils/permission';
import {IEmptyViewProps} from 'src/v2/components/molecules/emptyView';
import { AppStylesV2 } from 'src/AppV2.style';

const CONTACTS_PERMISSION = Platform.select({
  ios: Permissions.PERMISSIONS.IOS.CONTACTS,
  android: Permissions.PERMISSIONS.ANDROID.READ_CONTACTS,
});

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const contactsListData = useSelector(getContactsList);
  const userMobile = useSelector(getUserMobile);
  const {
    selectedContacts,
    addContact,
    removeContact,
    isEditing,
    localContactsList,
    multiContactData,
    setMultiContactData,
    setRequestAmount,
  } = useMoneyRequestContext();

  const [hasPermission, setHasPermission] = useState<boolean>(false);

  // Check contact permission status on mount
  useEffect(() => {
    const checkPermission = async () => {
      if (CONTACTS_PERMISSION) {
        const status = await Permissions.check(CONTACTS_PERMISSION);
        setHasPermission(status === Permissions.RESULTS.GRANTED);
      }
    };
    checkPermission();
  }, []);

  const handleAllowContacts = async () => {
    try {
      const granted = await urpayPermission.contacts();
      if (granted) {
        setHasPermission(true);
      }
    } catch (error) {
      console.warn('Failed to request contact permission:', error);
    }
  };


  const { contacts, version } = useMemo(() => {
    const reduxContacts = Array.isArray(contactsListData)
      ? contactsListData
      : [];
    // Merge local contacts with redux contacts, avoiding duplicates
    const combinedContacts = _.uniqBy(
      [...localContactsList, ...reduxContacts],
      'mobile'
    );
    return {
      contacts: combinedContacts,
      version: Math.random(),
    };
  }, [contactsListData]);

  const groupingFunction = useCallback(
    (data: ContactType[]): Section<ContactType>[] => {
      // Create "Send to unsaved" section as first item

      const grouped: Record<string, ContactType[]> = {};

      data.forEach((item) => {
        const name = item?.fullName || item?.mobile || '';
        const firstChar = name.charAt(0).toUpperCase();
        const letter = /^[A-Z]$/.test(firstChar) ? firstChar : '#';

        if (!grouped[letter]) {
          grouped[letter] = [];
        }
        grouped[letter].push(item);
      });

      // Sort items within each group
      Object.keys(grouped).forEach((letter) => {
        grouped[letter].sort((a, b) => {
          const nameA = a?.fullName || a?.mobile || '';
          const nameB = b?.fullName || b?.mobile || '';
          return nameA.localeCompare(nameB);
        });
      });

      const contactSections = Object.keys(grouped)
        .sort()
        .map((letter) => ({
          title: letter,
          data: grouped[letter],
        }));

      return [...contactSections];
    },
    []
  );

  const fetchData = useCallback(
    async (
      request?: SectionListRequest | undefined
    ): Promise<SectionListResponse<ContactType>> => {
      let contactsArray = Array.isArray(contacts) ? contacts : [];

      // Filter to show only URPay contacts (matching old RequestMoneyV2 showOnlyUrpayContacts={true})
      contactsArray = contactsArray.filter(
        (contact) => contact?.isURPay === true
      );

      if (request?.search) {
        const searchLower = request.search.toLowerCase();
        contactsArray = contactsArray.filter((contact) => {
          const fullName = contact?.fullName?.toLowerCase() || '';
          const mobile = contact?.mobile?.toLowerCase() || '';
          return fullName.includes(searchLower) || mobile.includes(searchLower);
        });
      }

      // Return flat array - groupingFunction will convert it to sections
      // Type assertion needed because fetchData returns flat array but type expects sections
      // The screenSectionList component uses groupingFunction to convert flat → sections
      return {
        data: contactsArray as any, // groupingFunction will convert ContactType[] → Section<ContactType>[]
        pagination: request?.pagination,
      };
    },
    [contacts]
  );

  const handleContactToggle = useCallback(
    (contact: ContactType) => {
      // Check if user is trying to add themselves (matching old ContactsListV2 validation)
      if (contact.mobile === userMobile) {
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg2'), 'danger'));
        return;
      }

      const isSelected = !!selectedContacts[contact.mobile];
      if (isSelected) {
        removeContact(contact.mobile);
      } else {
        addContact(contact);
      }
    },
    [selectedContacts, addContact, removeContact, userMobile, dispatch, t]
  );

  const handleContinue = useCallback(() => {
    const selectedCount = Object.keys(selectedContacts).length;
    if (selectedCount === 0) {
      dispatch(SetToast(t('MoneyReq.SelectContact.ErrorMsg') || 'Please select at least one contact', 'danger'));
      return;
    }

    const newIsSingle = selectedCount === 1;

    // If editing, check if contact type changed (single↔multi)
    if (isEditing) {
      // Determine previous contact type from multiContactData presence
      const wasMulti = multiContactData !== null && (multiContactData.contacts?.length ?? 0) > 1;
      const wasSingle = !wasMulti;
      
      const typeChanged = (wasSingle && !newIsSingle) || (wasMulti && newIsSingle);
      
      if (typeChanged) {
        // Contact type changed - need to re-enter amounts
        // Clear previous data as it may not be compatible
        if (newIsSingle) {
          // Switching from multi to single - clear multiContactData
          setMultiContactData(null);
          navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT);
        } else {
          // Switching from single to multi - clear single amount and go to details
          setRequestAmount('');
          navigation.navigate(PRV_Routes.MONEY_REQUEST.REQUEST_DETAILS);
        }
        return;
      }
      
      // No type change - go back to confirmation
      navigation.navigate(PRV_Routes.MONEY_REQUEST.CONFIRMATION);
      return;
    }

    // Navigate based on number of selected contacts (matching old RequestMoneyV2 flow)
    if (selectedCount === 1) {
      // Single contact → Enter Amount screen
      navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT);
    } else {
      // Multiple contacts → Request Details screen (SplitAmount in old flow)
      navigation.navigate(PRV_Routes.MONEY_REQUEST.REQUEST_DETAILS);
    }
  }, [selectedContacts, isEditing, multiContactData, navigation, dispatch, t, setMultiContactData, setRequestAmount]);

  const handleUnsavedNumber = useCallback(() => {
    navigation.navigate(PRV_Routes.MONEY_REQUEST.UNSAVED_NUMBER);
  }, [navigation]);

  // Empty view props based on permission state
  const emptyViewProps = useMemo<IEmptyViewProps>(
    () => ({
      iconName: 'RevampEmptyContactUser',
          iconFill: AppStylesV2.content_paragraph,
      titleKey: {key: 'neopGifts.Contacts.Title'},
      subTitleKey: hasPermission
        ? undefined
        : {key: 'neopGifts.Contacts.Description'},
      cta: hasPermission
        ? undefined
        : {
            label: {key: 'AllowAccess.Button'},
            onPress: handleAllowContacts,
          },
    }),
    [hasPermission, handleAllowContacts]
  );

  return {
    fetchData,
    groupingFunction,
    handleContactToggle,
    handleContinue,
    handleUnsavedNumber,
    selectedContacts,
    version: version.toString(),
    emptyViewProps,
  };
};

export default useController;
