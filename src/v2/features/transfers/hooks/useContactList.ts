import {useCallback, useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {BeneficiaryUtils} from '../features/beneficiaries/util/functions';
import {useNavigation} from '@react-navigation/core';
import {
  SectionListRequest,
  SectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import {getContactsList} from 'urpay/redux/redux.selectors';
import {isFamilyMember} from '../utils/isFamilyMember';
import {Util} from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';
import i18n from 'src/i18next/i18n';
import {IBeneficiaryController} from '../features/beneficiaries/screens/allBeneficiaries/useController';
import {TBeneficiary} from '../features/beneficiaries/util/constant';
import AppContext from 'urpay/utils/AppContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {buildWalletTransferPayload} from '../utils/walletContact';

const HIDDEN_CONTACTS_KEY = 'hiddenUrpayContacts';

export interface UseContactListOptions {
  refreshVersion?: number;
  searchValue?: string;
}

export function useContactList(
  options?: UseContactListOptions | number
): IBeneficiaryController & {hasContactPermission: boolean} {
  const navigation = useNavigation();
  const refreshVersion =
    typeof options === 'number' ? options : options?.refreshVersion;
  const searchValue =
    typeof options === 'object' ? options?.searchValue : undefined;
  const contactsListData = useSelector(getContactsList);
  const [version, setVersion] = useState(refreshVersion?.toString() || '');
  const [hasContactPermission, setHasContactPermission] =
    useState<boolean>(false);


  // Update version when refreshVersion changes to trigger revalidation
  useEffect(() => {
    setVersion(refreshVersion?.toString() || '');
  }, [refreshVersion]);

  useEffect(()=>{
    setVersion(new Date().toISOString());
  },[contactsListData])

  // Check permission, load contacts from device, return contacts directly
  const loadContacts = useCallback(
    async (requestPermission: boolean, refresh = false): Promise<any[]> => {
      try {
        const isGranted =
          await Util.Functions.CheckContactsPermission(requestPermission);
        setHasContactPermission(isGranted);
        if (!isGranted) {
          return [];
        }
        if (!requestPermission && contactsListData?.length > 0) {
          return filteredContacts;
        }
        const contacts = await Util.SharedProcess.GetContactsList();
        if (refresh) {
          setVersion(new Date().toString());
        }
        return contacts || [];
      } catch (error) {
        console.warn('Error checking/fetching contacts:', error);
      }
      return [];
    },
    [contactsListData, filteredContacts]
  );

  const handleOneTimeTransfer = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
      screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.ONE_TIME_TRANSFER,
    });
  }, [navigation]);

  const handleTransferViaQR = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
      screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.QR_CODE,
    });
  }, [navigation]);

  const headerActions = useMemo(
    () => [
      {
        title: {key: 'OneTimeTransfer.Button'},
        iconName: 'userUrpayBlue',
        onPress: handleOneTimeTransfer,
      },
      {
        title: {key: 'TransferViaQr.Button'},
        iconName: 'QRIcon',
        onPress: handleTransferViaQR,
      },
    ],
    [handleOneTimeTransfer, handleTransferViaQR]
  );

  const handlePress = useCallback(
    (item: any) => {
      const {isKid, kid} = isFamilyMember(item?.mobile);

      if (isKid) {
        // @ts-ignore
        navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
          screen: PrivateRoutes.FAMILY_ROUTES.TOPUP_AMOUNT,
          params: {
            payload: kid,
          },
        });
        return;
      }

      const payload = buildWalletTransferPayload(item);
      // @ts-ignore
      navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
        screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT,
        params: {
          contact: payload.contact,
          mobile: payload.contact.mobile,
          beneficiaryName: payload.contact.fullName,
        },
      });
    },
    [navigation]
  );

  // Filter out hidden contacts — used for subsequent fetchData calls (search, scroll)
  const filteredContacts = useMemo(() => {
    if (!contactsListData) {
      return [];
    }
    const hiddenContacts: string[] =
      AppContext.get(HIDDEN_CONTACTS_KEY, true) || [];
    return contactsListData.filter((contact: any) => {
      const contactId = contact.id || contact.beneficiaryId;
      return !hiddenContacts.includes(contactId);
    });
  }, [contactsListData]);

  const contactCount = useMemo(
    () => (filteredContacts ? filteredContacts.length : 0),
    [filteredContacts]
  );

  const [searchResultCount, setSearchResultCount] = useState<number>(0);

  const fetchData = useCallback(
    async (
      request: SectionListRequest
    ): Promise<SectionListResponse<TBeneficiary>> => {
      let contacts: any[];

      contacts = await loadContacts(false);

      let searchResult = null;
      if (request.search) {
        //@ts-ignore
        searchResult = languageUtil.SearchItems(contacts, request.search, {
          [i18n.language]: 'fullName',
        });
        setSearchResultCount(searchResult?.length || 0);
      } else {
        setSearchResultCount(contacts?.length || 0);
      }
      return {
        data: searchResult || contacts || [],
      };
    },
    [filteredContacts, contactsListData, loadContacts]
  );

  const emptyViewProps = useMemo(() => {
    return {
      iconName: 'userUrpay',
      titleKey: {key: 'neopRemit.BeneficiariesY.Title1'},
      subTitleKey: hasContactPermission
        ? undefined
        : {key: 'neopRemit.BeneficiariesY.Des1'},
      cta: hasContactPermission
        ? undefined
        : {
            iconName: 'twoUsersClose',
            label: {
              key: 'AllowContactAccess.Button',
            },
            onPress: () => loadContacts(true, true),
          },
    };
  }, [hasContactPermission, loadContacts]);

  const errorViewProps = useMemo(() => {
    return {
      iconName: 'errorSVG',
      titleLabel: {key:'neopRemitt.Beneficiaries.Error.Title'}, // needs translation, and no figma for it.
      subTitleLabel: {key:'neopRemitt.Beneficiaries.Error.SubTitle'},
    };
  }, []);

  const getBadgeIconName = useCallback(
    (item: any) => item?.isURPay ? 'UrpayBadge' : undefined,
    []
  );

  return {
    fetchData,
    totalItems: contactCount,
    emptyViewProps,
    errorViewProps,
    version,
    headerActions,
    groupingFunction: BeneficiaryUtils.groupByLetter,
    handlePress,
    getBadgeIconName,
    canShowFrequentBeneficiary: true,
    hasContactPermission,
  };
}
