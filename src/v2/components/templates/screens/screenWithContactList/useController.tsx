import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {InteractionManager} from 'react-native';
import {useSelector} from 'react-redux';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {IContact, IContactFilter} from './types';
import {
  ISectionListRequest,
  ISectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';

import {getContactsList} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {IScreenWithContactListProps} from './types';

const FILTER_LABEL_KEYS: Record<Exclude<IContactFilter['type'], 'Custom'>, string> = {
  Urpay: 'Urpay.Tab',
  'Non-urpay': 'NonUrpay.Tab',
  'All-Contacts': 'Contacts.Tab3',
};

const useController = ({
  headerProps: rawHeaderProps,
  isMultipleSelection = false,
  onSelectContact,
  onSelectContacts,
  onAddNewContact,
  filters,
}: IScreenWithContactListProps) => {
  const {
    defaultFilter: _df,
    showAddContact,
    headerLabel,
    subTitleLabel,
    ...restHeaderProps
  } = rawHeaderProps ?? {};

  const [showAddNewModal, setShowAddNewModal] = useState(false);

  const contactsList = useSelector(getContactsList);
  const [version, setVersion] = useState(0);
  const prevLengthRef = useRef(0);

  useEffect(() => {
    const loadContacts = async () => {
      try {
        const authorized = await Util.Functions.CheckContactsPermission(false);
        if (authorized === false) {
          setTimeout(async () => {
            try {
              const granted =
                await Util.Functions.CheckContactsPermission(true);
              if (granted) {
                await Util.SharedProcess.GetContactsList();
              }
            } catch {}
          }, 1000);
        } else if (!contactsList || contactsList.length === 0) {
          await Util.SharedProcess.GetContactsList();
        }
      } catch {}
    };
    loadContacts();
  }, []);

  useEffect(() => {
    const newLength = contactsList?.length ?? 0;
    if (newLength !== prevLengthRef.current) {
      prevLengthRef.current = newLength;
      setVersion((v) => v + 1);
    }
  }, [contactsList]);

  const applySearch = useCallback(
    (contacts: IContact[], query?: string): IContact[] => {
      if (!query) return contacts;
      const q = query.toLowerCase();
      return contacts.filter(
        (c) =>
          (c.fullName || '').toLowerCase().includes(q) ||
          (c.mobile || '').includes(q),
      );
    },
    [],
  );

  const getUrpayContacts = useCallback(
    (contacts: IContact[]): IContact[] =>
      contacts.filter((c) => c.isURPay === true),
    [],
  );

  const getNonUrpayContacts = useCallback(
    (contacts: IContact[]): IContact[] =>
      contacts.filter((c) => c.isURPay !== true),
    [],
  );

  const chipsList = useMemo<IChoiceChipProps<number>[]>(() => {
    if (!filters || filters.length === 0) {
      return [];
    }
    return filters.map((filter, index) => ({
      label: filter.title ?? {key: FILTER_LABEL_KEYS[filter.type]},
      payload: index,
    }));
  }, [filters]);

  const fetchData = useCallback(
    async (
      request?: ISectionListRequest
    ): Promise<ISectionListResponse<IContact>> => {
      await new Promise<void>((resolve) =>
        InteractionManager.runAfterInteractions(resolve)
      );

      const filterIndex =
        typeof request?.filter === 'number' ? request.filter : 0;
      const currentFilter = filters?.[filterIndex];

      const all: IContact[] = Array.isArray(contactsList)
        ? [...contactsList]
        : [];

      switch (currentFilter?.type) {
        case 'Urpay':
          return {data: getUrpayContacts(applySearch(all, request?.search)) as any};
        case 'Non-urpay':
          return {data: getNonUrpayContacts(applySearch(all, request?.search)) as any};
        case 'Custom':
          if (currentFilter.fetchData) {
            return currentFilter.fetchData(request);
          }
          return {data: (currentFilter.filterData?.(applySearch(all, request?.search)) ?? applySearch(all, request?.search)) as any};
        case 'All-Contacts':
        default:
          return {data: applySearch(all, request?.search) as any};
      }
    },
    [contactsList, filters]
  );

  const groupingFunction = useCallback(
    (data: IContact[]): Section<IContact>[] => {
      const grouped: Record<string, IContact[]> = {};
      data.forEach((contact) => {
        const key = (contact.fullName?.charAt(0) || '#').toUpperCase();
        if (!grouped[key]) {
          grouped[key] = [];
        }
        grouped[key].push(contact);
      });
      return Object.keys(grouped)
        .sort()
        .map((letter, index) => ({
          title: letter,
          data: grouped[letter],
          index,
        }));
    },
    []
  );

  const [selectedContacts, setSelectedContacts] = useState<
    Record<string, IContact>
  >({});

  const handleFilterChange = useCallback(() => {
    setSelectedContacts({});
  }, []);

  const toggleContact = useCallback((contact: IContact) => {
    setSelectedContacts((prev) => {
      const next = {...prev};
      if (next[contact.mobile]) {
        delete next[contact.mobile];
      } else {
        next[contact.mobile] = contact;
      }
      return next;
    });
  }, []);

  const handleItemPress = useCallback(
    (_id: string, item: IContact) => {
      if (isMultipleSelection) {
        toggleContact(item);
      } else {
        onSelectContact?.(item);
      }
    },
    [isMultipleSelection, onSelectContact, toggleContact]
  );


  const handleConfirm = useCallback(() => {
    onSelectContacts?.(Object.values(selectedContacts));
  }, [onSelectContacts, selectedContacts]);

  const selectedCount = Object.keys(selectedContacts).length;

  const footerProps = useMemo(() => {
    if (!isMultipleSelection) {
      return undefined;
    }
    return {
      primaryButton: {
        label: {key: 'general.confirm'},
        onPress: handleConfirm,
        disabled: selectedCount === 0,
      },
    };
  }, [isMultipleSelection, handleConfirm, selectedCount]);

  const toggleAddNewModal = useCallback(
    () => setShowAddNewModal((prev) => !prev),
    []
  );

  const handleNewContact = useCallback(
    (contact: IContact) => {
      setShowAddNewModal(false);
      onAddNewContact?.(contact);
    },
    [onAddNewContact]
  );

  const headerProps = useMemo(
    () => ({
      ...restHeaderProps,
      headerLabel: headerLabel ?? {key: 'neoC&P.ContactList.Title1'},
      subTitleLabel: subTitleLabel,
      ...(showAddContact
        ? {rightActions: [{iconName: 'userAdd', onPress: toggleAddNewModal}]}
        : {}),
    }),
    [rawHeaderProps, showAddContact, toggleAddNewModal]
  );

  const emptyViewProps = useMemo(
    () => ({
      iconName: 'People#revamp' as const,
      titleKey: {key: 'W2W.AllCon.Title1'},
      subTitleKey: {key: 'W2W.AllCon.Des1'},
    }),
    [],
  );

  return {
    fetchData,
    groupingFunction,
    chipsList,
    footerProps,
    headerProps,
    handleFilterChange,
    showAddNewModal,
    toggleAddNewModal,
    handleNewContact,
    version: version.toString(),
    emptyViewProps,
    isMultipleSelection,
    selectedContacts,
    handleItemPress,
    toggleContact,
  };
};

export default useController;
