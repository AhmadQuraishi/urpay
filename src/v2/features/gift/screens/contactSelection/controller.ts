import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useCallback, useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import { SetToast } from 'urpay/redux/redux.actions';
import {
  getContactsList,
  getMobile,
  getSendGift,
  getUserConsumerId,
} from 'urpay/redux/redux.selectors';
import { useGiftContext } from '../../context';
import API from 'src/api';
import type { ContactType } from '../../apis/types';
import { ERROR_CODES } from 'src/constants/errorCodes';
import {
  Section,
  SectionListRequest,
  SectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import {
  endGiftMode,
  getGiftModeCachedData,
} from 'src/v2/features/marketplace/util';
import { Util } from 'urpay/utils';
import { getInviteFriendLink } from 'src/container/rewards/hooks/useLink';
import * as Permissions from 'react-native-permissions';
import { Platform } from 'react-native';
import { urpayPermission } from 'urpay/utils/permission';
import { IEmptyViewProps } from 'src/v2/components/molecules/emptyView';
import { AppStylesV2 } from 'src/AppV2.style';

type RouteParams = {
  enteredFromNormalStore: boolean;
};

const CONTACTS_PERMISSION = Platform.select({
  ios: Permissions.PERMISSIONS.IOS.CONTACTS,
  android: Permissions.PERMISSIONS.ANDROID.READ_CONTACTS,
});

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
  const enteredFromNormalStoreRouteParam =
    route?.params?.enteredFromNormalStore;
  const { t } = useTranslation();
  const contactsListData = useSelector(getContactsList);
  const { setSelectedContact, isEditing, giftFlowType } = useGiftContext();
  const [contacts, setContacts] = useState<ContactType[]>([]);
  const [selectedChip, setSelectedChip] = useState<'URPAY' | 'NON_URPAY'>(
    'URPAY'
  );
  const [version, setVersion] = useState(0);
  const [urpayContactsCount, setUrpayContactsCount] = useState(0);
  const [nonUrpayContactsCount, setNonUrpayContactsCount] = useState(0);
  const [contactValidationCache, setContactValidationCache] = useState<
    Record<string, boolean>
  >({});
  const loginMobile = useSelector(getMobile);
  const userConsumerId = useSelector(getUserConsumerId);

  // Contact permission state
  const [hasPermission, setHasPermission] = useState<boolean>(false);

  // Check contact permission status on mount
  useEffect(() => {
    const checkPermission = async () => {
      if (CONTACTS_PERMISSION) {
        const status = await Permissions.check(CONTACTS_PERMISSION);
        setHasPermission(
          status === Permissions.RESULTS.GRANTED ||
            status === Permissions.RESULTS.LIMITED
        );
      }
    };
    checkPermission();
  }, []);

  // Reset store gift mode if the user leaves this screen by going back
  // (entered from the normal store) so later store screens are not gifting.
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      const enteredFromNormalStore =
        enteredFromNormalStoreRouteParam ??
        getGiftModeCachedData()?.enteredFromNormalStore ??
        false;
      if (enteredFromNormalStore) {
        endGiftMode();
      }
    });
    return unsubscribe;
  }, [navigation, enteredFromNormalStoreRouteParam]);

  // Load contacts into redux on mount when permission is already granted,
  // otherwise request permission (and load contacts once granted).
  useEffect(() => {
    const loadContacts = async () => {
      try {
        const authorized = await Util.Functions.CheckContactsPermission(false);
        if (authorized === false) {
          setTimeout(async () => {
            try {
              const granted = await Util.Functions.CheckContactsPermission(
                true
              );
              if (granted) {
                await Util.SharedProcess.GetContactsList();
                setHasPermission(true);
              }
            } catch {}
          }, 1000);
        } else if (!contactsListData || contactsListData.length === 0) {
          await Util.SharedProcess.GetContactsList();
          setHasPermission(true);
        }
      } catch {}
    };
    loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAllowContacts = async () => {
    try {
      if (CONTACTS_PERMISSION) {
        const status = await Permissions.check(CONTACTS_PERMISSION);

        if (status === Permissions.RESULTS.BLOCKED||status===Permissions.RESULTS.DENIED) {
          await Permissions.openSettings();
          return;
        }
      }
      const granted = await urpayPermission.contacts();
      if (granted) {
        setHasPermission(true);
        await Util.SharedProcess.GetContactsList();
      }
    } catch (error) {
      console.warn('Failed to request contact permission:', error);
    }
  };

  // Non-Urpay bottom sheet state
  const [isNonUrpayBottomSheetVisible, setIsNonUrpayBottomSheetVisible] =
    useState(false);
  const [selectedNonUrpayContact, setSelectedNonUrpayContact] =
    useState<ContactType | null>(null);
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [referralCode, setReferralCode] = useState<string | null>(null);

  // Fetch invite link and referral code on mount
  useEffect(() => {
    const fetchInviteData = async () => {
      if (userConsumerId) {
        try {
          const link = await getInviteFriendLink(userConsumerId);
          setInviteLink(link);
        } catch (error: any) {
          dispatch(SetToast(API.getErrorMessage(error?.errorCode), 'warning'));
        }
      }

      // Generate referral code
      try {
        const response = await API.API_Calls.Transfers.referralCodeGenerate({
          purpose: 'Referral_gift',
        });
        if (!response.withError) {
          setReferralCode(response.body?.referralCode);
        }
      } catch (error: any) {
        // Silent fail for referral code
      }
    };

    fetchInviteData();
  }, [userConsumerId]);
  useEffect(() => {
    const contactsArray = Array.isArray(contactsListData)
      ? contactsListData
      : [];
    setContacts(contactsArray);

    const urpayCount = contactsArray.filter((c) => {
      if (c.isURPay === true) {
        return true;
      }
      return contactValidationCache[c.mobile] === true;
    }).length;

    const nonUrpayCount = contactsArray.filter((c) => {
      if (c.isURPay === false) {
        return true;
      }
      if (c.isURPay === undefined && !contactValidationCache[c.mobile]) {
        return true;
      }
      return contactValidationCache[c.mobile] === false;
    }).length;

    setUrpayContactsCount(urpayCount);
    setNonUrpayContactsCount(nonUrpayCount);
    setVersion((prev) => prev + 1);
  }, [contactsListData, contactValidationCache]);

  const groupingFunction = useCallback(
    (data: ContactType[]): Section<ContactType>[] => {
      if (!data || data.length === 0) {
        return [];
      }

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

      return Object.keys(grouped)
        .sort()
        .map((letter) => ({
          title: letter,
          data: grouped[letter],
        }));
    },
    [selectedChip]
  );

  const fetchData = useCallback(
    async (
      request?: SectionListRequest | undefined
    ): Promise<SectionListResponse<ContactType>> => {
      let contactsArray = Array.isArray(contactsListData)
        ? contactsListData
        : [];

      if (request?.search) {
        const searchLower = request.search.toLowerCase();
        contactsArray = contactsArray.filter((contact) => {
          const fullName = contact?.fullName?.toLowerCase() || '';
          const mobile = contact?.mobile?.toLowerCase() || '';
          return fullName.includes(searchLower) || mobile.includes(searchLower);
        });
      }

      if (selectedChip === 'URPAY') {
        contactsArray = contactsArray.filter((contact) => {
          if (contact.isURPay === true) {
            return true;
          }
          return contactValidationCache[contact.mobile] === true;
        });
      } else {
        contactsArray = contactsArray.filter((contact) => {
          if (contact.isURPay === false) {
            return true;
          }
          if (
            contact.isURPay === undefined &&
            !contactValidationCache[contact.mobile]
          ) {
            return true;
          }
          return contactValidationCache[contact.mobile] === false;
        });
      }

      return {
        data: contactsArray,
        pagination: request?.pagination,
      };
    },
    [contactsListData, selectedChip, contactValidationCache]
  );

  const handleChipPress = useCallback((payload: any) => {
    const newChip = payload?.payload || payload || 'URPAY';
    setSelectedChip(newChip);
    setVersion((prev) => prev + 1);
  }, []);

  const handleContactSelect = useCallback(
    async (contact: ContactType) => {
      // Check if it's the user's own number first
      if (contact.mobile === loginMobile) {
       
        dispatch(SetToast(t("neopGifts.SelfGift.ErrorMsg"), 'danger'));
        return;
      }

      try {
        const response = await API.API_Calls.SendGift.ValidateWalletContact({
          targetMobileNumber: contact.mobile,
          transactionRequestType: 'COUT_GIFT_REQUEST',
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          if (response.errorCode === ERROR_CODES.CONSUMER_NOT_FOUND) {
            // Contact is not an Urpay user
            setContactValidationCache((prev) => ({
              ...prev,
              [contact.mobile]: false,
            }));
            if (giftFlowType === 'Cash') {
              // Cash gift: proceed normally to enter amount
              setSelectedContact(contact);
              navigation.navigate(PRV_Routes.GIFT.ENTER_AMOUNT);
            } else {
              // Store gift: show non-Urpay bottom sheet
              setSelectedNonUrpayContact(contact);
              setIsNonUrpayBottomSheetVisible(true);
            }
          }
        } else {
          if (response.body.isAllowedTransaction) {
            setContactValidationCache((prev) => ({
              ...prev,
              [contact.mobile]: true,
            }));

            if (giftFlowType === 'Store') {
              const inquireContact =
                await API.API_Calls.Store.getGiftUserDetailsByMobile({
                  mobileNumber: contact.mobile,
                });
              setSelectedContact({
                ...contact,
                partyId: inquireContact?.body?.partyId,
                walletId: inquireContact?.body?.walletId,
              });
            } else {
              setSelectedContact(contact);
            }
            // If editing, go back to confirmation
            if (isEditing) {
              navigation.navigate(PRV_Routes.GIFT.CONFIRMATION);
            } else {
              if (giftFlowType === 'Cash') {
                // Cash
                navigation.navigate(PRV_Routes.GIFT.ENTER_AMOUNT);
              } else {
                // Store
                const enteredFromNormalStore =
                  enteredFromNormalStoreRouteParam ??
                  getGiftModeCachedData()?.enteredFromNormalStore ??
                  false;

                if (enteredFromNormalStore) {
                  navigation.navigate(PRV_Routes.GIFT.GIFT_CATEGORY);
                } else {
                  navigation.navigate(PRV_Routes.GIFT.STORE_SEARCH);
                }
              }
            }
          } else {
            setContactValidationCache((prev) => ({
              ...prev,
              [contact.mobile]: false,
            }));
            if (giftFlowType === 'Cash') {
              setSelectedContact(contact);
              navigation.navigate(PRV_Routes.GIFT.ENTER_AMOUNT);
            } else {
              setSelectedNonUrpayContact(contact);
              setIsNonUrpayBottomSheetVisible(true);
            }
          }
        }
      } catch (e: any) {
        if (e.errorCode === ERROR_CODES.CONSUMER_NOT_FOUND) {
          setContactValidationCache((prev) => ({
            ...prev,
            [contact.mobile]: false,
          }));
          if (giftFlowType === 'Cash') {
            setSelectedContact(contact);
            navigation.navigate(PRV_Routes.GIFT.ENTER_AMOUNT);
          } else {
            setSelectedNonUrpayContact(contact);
            setIsNonUrpayBottomSheetVisible(true);
          }
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
        }
      }
    },
    [
      dispatch,
      navigation,
      setSelectedContact,
      isEditing,
      t,
      giftFlowType,
      loginMobile,
    ]
  );

  const handleInvitePress = useCallback(() => {
    if (selectedNonUrpayContact) {
      // Share/invite logic using Util.Functions.Share
      const shareMessage = t('InviteFriend.shareMess', {
        link: inviteLink || '',
        code: referralCode || '',
      });
      Util.Functions.Share(shareMessage);
      setIsNonUrpayBottomSheetVisible(false);
      setSelectedNonUrpayContact(null);
    }
  }, [selectedNonUrpayContact, t, inviteLink, referralCode]);

  const handleCancelBottomSheet = useCallback(() => {
    setIsNonUrpayBottomSheetVisible(false);
    setSelectedNonUrpayContact(null);
  }, []);

  // Empty view props based on permission state
  const emptyViewProps = useMemo<IEmptyViewProps>(
    () => ({
      iconName: 'RevampEmptyContactUser',
      iconFill: AppStylesV2.content_paragraph,
      titleKey: { key: 'neopGifts.Contacts.Title' },
      subTitleKey: hasPermission
        ? undefined
        : { key: 'neopGifts.Contacts.Description' },
      cta: hasPermission
        ? undefined
        : {
            label: { key: 'AllowAccess.Button' },
            onPress: handleAllowContacts,
          },
    }),
    [hasPermission, handleAllowContacts]
  );

  return {
    fetchData,
    groupingFunction,
    handleChipPress,
    selectedChip,
    urpayContactsCount,
    nonUrpayContactsCount,
    handleContactSelect,
    version: version.toString(),
    // Non-Urpay bottom sheet
    isNonUrpayBottomSheetVisible,
    handleInvitePress,
    handleCancelBottomSheet,
    selectedNonUrpayContact,
    // Empty view props
    emptyViewProps,
  };
};

export default useController;
