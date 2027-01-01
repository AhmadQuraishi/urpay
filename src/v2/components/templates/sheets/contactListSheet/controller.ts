import {useEffect, useMemo, useCallback, useRef} from 'react';
import {useSelector} from 'react-redux';
import API from 'src/api';
import {
  getContactsList,
  getUserMobile,
  getUserConsumerName,
  getUserProfilePic,
  getUserWallets,
  getOptimizedContacts,
  getIntContactsList,
} from 'src/redux/redux.selectors';
import {FilterDataWithSearchKey} from 'src/components/contactsList/Util';
import languageUtil from 'src/util/languageUtil';
import {ContactFilterMode, ContactItem} from './types';
import {PROVIDERS} from 'src/v2/features/telecom/util/constants';
import {Util} from 'urpay/utils';
import {
  ISectionListRequest,
  ISectionListResponse,
  Section,
} from 'src/v2/components/organisms/screenSectionList/types';

// Filter contacts based on provider
const filterContactsByProvider = (
  contacts: ContactItem[],
  providerId?: string,
): ContactItem[] => {
  if (!providerId || !contacts || contacts.length === 0) {
    return contacts;
  }

  const providerIdStr = String(providerId);
  const isZainOrMobily = [PROVIDERS.ZAIN, PROVIDERS.MOBILY].includes(
    providerIdStr,
  );

  if (isZainOrMobily) {
    return contacts.filter(contact => {
      const mobile = contact.mobile || '';
      const cleanMobile = mobile.replace(/^\+966/, '').replace(/^966/, '');
      return !cleanMobile.startsWith('8');
    });
  }

  return contacts;
};

// Normalize mobile number helper
const normalizeMobile = (mobile: string = '', isInternational: boolean) => {
  let cleaned = mobile.replace(/[\s-]/g, '');
  if (!isInternational) {
    cleaned = cleaned
      .replace(/^\+966/, '')
      .replace(/^00966/, '')
      .replace(/^966/, '');
  } else {
    cleaned = cleaned.replace(/^\+/, '');
  }
  return cleaned;
};

const buildKeys = (mobile: string = '', isInternational: boolean) => {
  const keys = new Set<string>();
  const base = mobile.replace(/[\s-]/g, '');
  if (base) {
    keys.add(base);
    if (base.startsWith('+')) {
      keys.add(base.slice(1));
    }
  }
  const normalized = normalizeMobile(mobile, isInternational);
  if (normalized) {
    keys.add(normalized);
  }
  return Array.from(keys);
};

export const useContactListSheetController = (
  providerId?: string,
  transactionRequestType?: string,
  isInternational: boolean = false,
) => {
  // Redux selectors
  const contactsList = useSelector(getContactsList);
  const userMobile = useSelector(getUserMobile);
  const userConsumerName = useSelector(getUserConsumerName);
  const userProfilePic = useSelector(getUserProfilePic);
  const userWallets = useSelector(getUserWallets);
  const optimizedContacts = useSelector(getOptimizedContacts);
  const intlContacts = useSelector(getIntContactsList);

  const baseContacts = isInternational ? intlContacts : contactsList;

  // Refs for caching frequent contacts and tracking filter mode
  const frequentCacheRef = useRef<ContactItem[]>([]);
  const hasFetchedFrequentRef = useRef(false);
  const filterModeRef = useRef<ContactFilterMode>('frequent');

  // Check and load contacts if needed
  const checkAndLoadContacts = useCallback(async () => {
    try {
      const isAuthorized = await Util.Functions.CheckContactsPermission(false);
      if (isAuthorized === false) {
        setTimeout(async () => {
          try {
            const granted =
              await Util.Functions.CheckContactsPermission(true);
            if (granted === true) {
              await Util.SharedProcess.GetContactsList();
            }
          } catch (error) {
            console.error('CheckContactsPermission error', error);
          }
        }, 1000);
      } else if (!contactsList || contactsList.length === 0) {
        await Util.SharedProcess.GetContactsList();
      }
    } catch (error) {
      console.error('checkAndLoadContacts error', error);
    }
  }, [contactsList]);

  // Load contacts on mount
  useEffect(() => {
    checkAndLoadContacts();
  }, []);

  // Invalidate frequent cache when provider/transactionRequestType changes
  useEffect(() => {
    frequentCacheRef.current = [];
    hasFetchedFrequentRef.current = false;
  }, [transactionRequestType, providerId]);

  // Create user's own contact item
  const userContactItem = useMemo<ContactItem | null>(() => {
    if (!userMobile || !userConsumerName) return null;

    return {
      mobile: userMobile,
      fullName: languageUtil.GetVariableTranslation(userConsumerName),
      name: userConsumerName,
      profilePic: userProfilePic,
      img: userProfilePic,
      isURPay: true,
      id: userMobile,
    };
  }, [userMobile, userConsumerName, userProfilePic]);

  // Provider-filtered contacts for "all" mode
  const providerFilteredContacts = useMemo(() => {
    if (!baseContacts || baseContacts.length === 0) return [];
    if (isInternational) return baseContacts;
    return filterContactsByProvider(baseContacts, providerId);
  }, [baseContacts, providerId, isInternational]);

  // Internal: fetch frequent contacts from API
  const fetchFrequentFromAPI = useCallback(async (): Promise<ContactItem[]> => {
    if (!userWallets?.length || !transactionRequestType) return [];

    try {
      const response =
        await API.API_Calls.SawaRechargeV2.getRecentRechargedNumbers({
          walletNumber: userWallets[0].id,
          transactionRequestType,
          kRechargedNumber: 50,
        } as any);

      if (response.withError === true) return [];

      const recentRechargedNumbers: string[] =
        (response as any).body?.recentRechargedMobileNumbers || [];

      const allContacts =
        (baseContacts && baseContacts.length && baseContacts) ||
        baseContacts ||
        [];

      const contactsMap: Record<string, any> = {};
      if (recentRechargedNumbers.length && allContacts.length) {
        allContacts.forEach(item => {
          buildKeys(item.mobile, isInternational).forEach(k => {
            contactsMap[k] = item;
          });
        });
      }

      const mappedContacts: ContactItem[] = recentRechargedNumbers.map(
        (number: string) => {
          const keys = buildKeys(number, isInternational);
          const itemKey = keys.find(k => contactsMap[k]);
          const item = itemKey ? contactsMap[itemKey] : undefined;
          if (item) {
            const fullName =
              item.fullName || item.name?.en || item.name?.ar || '';
            return {
              ...item,
              mobile: item.mobile || number,
              fullName,
              name: {ar: fullName, en: fullName},
              isURPay: item.isURPay || false,
              profilePic: item.img || item.profilePic,
              img: item.img || item.profilePic,
              id: item.id || number,
            };
          }

          const optimizedName = keys
            .map(k => optimizedContacts?.[k])
            .find(v => !!v);
          if (optimizedName) {
            return {
              mobile: number,
              fullName: optimizedName || '-',
              name: {ar: optimizedName, en: optimizedName},
              isURPay: true,
              id: number,
            };
          }

          return {
            mobile: number,
            fullName: '',
            isURPay: true,
            id: number,
          };
        },
      );

      return mappedContacts;
    } catch (e) {
      console.error('getRecentRechargedNumbers', e);
      return [];
    }
  }, [
    userWallets,
    baseContacts,
    isInternational,
    optimizedContacts,
    transactionRequestType,
  ]);

  // Apply search filtering helper
  const applySearchFilter = useCallback(
    (contacts: ContactItem[], searchQuery: string): ContactItem[] => {
      if (!searchQuery || searchQuery.trim() === '') return contacts;
      return FilterDataWithSearchKey(
        contacts,
        ['fullName', 'mobile'],
        searchQuery.toLowerCase(),
      );
    },
    [],
  );

  // Apply user contact filtering by provider and search
  const filterUserContact = useCallback(
    (searchQuery: string): ContactItem | null => {
      if (!userContactItem) return null;

      // Provider filter
      if (!isInternational) {
        const filtered = filterContactsByProvider(
          [userContactItem],
          providerId,
        );
        if (filtered.length === 0) return null;
      }

      // Search filter
      if (searchQuery && searchQuery.trim() !== '') {
        const searchLower = searchQuery.toLowerCase();
        const matchesName = userContactItem.fullName
          .toLowerCase()
          .includes(searchLower);
        const matchesMobile = userContactItem.mobile.includes(searchQuery);
        if (!matchesName && !matchesMobile) return null;
      }

      return userContactItem;
    },
    [userContactItem, providerId, isInternational],
  );

  /**
   * fetchData - compatible with ISectionListRequest/ISectionListResponse.
   * Called by ScreenSectionList whenever filter or search changes.
   * Returns flat ContactItem[] in the data field (groupingFunction handles sectioning).
   */
  const fetchData = useCallback(
    async (
      request?: ISectionListRequest,
    ): Promise<ISectionListResponse<ContactItem>> => {
      const filter = (request?.filter || 'frequent') as ContactFilterMode;
      const searchQuery = request?.search || '';
      filterModeRef.current = filter;

      if (filter === 'frequent') {
        // Fetch from API only once per provider/transactionRequestType combo
        if (!hasFetchedFrequentRef.current) {
          frequentCacheRef.current = await fetchFrequentFromAPI();
          hasFetchedFrequentRef.current = true;
        }

        // Apply provider filter
        let frequentList = isInternational
          ? frequentCacheRef.current
          : filterContactsByProvider(frequentCacheRef.current, providerId);

        // Prepend user contact
        const userContact = filterUserContact(searchQuery);
        if (userContact) {
          frequentList = [
            userContact,
            ...frequentList.filter(c => c.mobile !== userContact.mobile),
          ];
        }

        // Apply search filter
        const filtered = applySearchFilter(frequentList, searchQuery);
        return {data: filtered as any};
      } else {
        // All contacts mode
        const filtered = applySearchFilter(
          providerFilteredContacts,
          searchQuery,
        );
        return {data: filtered as any};
      }
    },
    [
      fetchFrequentFromAPI,
      filterUserContact,
      applySearchFilter,
      providerFilteredContacts,
      providerId,
      isInternational,
    ],
  );

  /**
   * groupingFunction - groups flat ContactItem[] into Section<ContactItem>[].
   * Uses filterModeRef to determine grouping strategy.
   */
  const groupingFunction = useCallback(
    (data: ContactItem[]): Section<ContactItem>[] => {
      const mode = filterModeRef.current;

      if (mode === 'frequent') {
        const sections: Section<ContactItem>[] = [];
        const userContact = userContactItem
          ? data.find(c => c.mobile === userContactItem.mobile)
          : null;
        const others = userContactItem
          ? data.filter(c => c.mobile !== userContactItem.mobile)
          : data;

        if (userContact) {
          sections.push({
            title: {key: 'Contacts.Hint1'},
            data: [userContact],
            index: 0,
          });
        }
        if (others.length > 0) {
          sections.push({
            title: {key: 'Contacts.Hint2'},
            data: others,
            index: sections.length,
          });
        }

        return sections;
      } else {
        // Alphabetical grouping for "all" mode
        const grouped: Record<string, ContactItem[]> = {};
        data.forEach(contact => {
          const firstLetter = (
            contact.fullName?.charAt(0) || '#'
          ).toUpperCase();
          if (!grouped[firstLetter]) grouped[firstLetter] = [];
          grouped[firstLetter].push(contact);
        });

        Object.keys(grouped).forEach(letter => {
          grouped[letter].sort((a, b) =>
            (a.fullName || '').localeCompare(b.fullName || ''),
          );
        });

        return Object.keys(grouped)
          .sort()
          .map((letter, index) => ({
            title: letter,
            data: grouped[letter],
            index,
          }));
      }
    },
    [userContactItem],
  );

  return {fetchData, groupingFunction};
};
