import {useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import {Util} from 'urpay/utils/index';
import {IEmptyViewProps} from 'src/v2/components/molecules/emptyView';
import {IErrorViewProps} from 'src/v2/components/molecules/errorView';
import {
  SectionListRequest,
  SectionListResponse,
  Section,
} from 'src/v2/components/organisms/screenSectionList';
import {BENEFICIARIES_TYPE, TBeneficiary} from '../../util/constant';
import {MusandEmployee} from 'src/v2/features/transfers/hooks/useMusand';
import {IAdBannerConfig} from 'src/v2/components/organisms/adBannerGroup';
import {TBeneficiariesTypes} from '../../types/index';
import {TransferActionCardProps} from 'src/v2/features/transfers/components/transferActionCard';
import {BeneficiaryUtils} from '../../util/functions';
import {useBeneficiariesTransfer} from '../../../../hooks/useBeneficiariesTransfer';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import useBankImageFromCode from 'src/container/beneficiaryManagement/hooks/useBankImageFromCode';
import {useContactList} from 'src/v2/features/transfers/hooks/useContactList';
import {BeneficiaryScreens} from '../../types';
import {BENEFICIARY_STATUS} from 'src/v2/features/transfers/features/internationalTransfer/constants';
import {TransferJourneyMode} from 'src/v2/features/transfers/features/internationalTransfer/types';

const BENEFICIARY_CHIPS_CONFIG: Array<{
  type: TBeneficiary;
  label: {key: string};
  selectedIcon: {iconName: string};
  unSelectedIcon: {iconName: string};
}> = [
  {
    type: BENEFICIARIES_TYPE.CONTACT,
    label: {key: 'Contact.Tab'},
    selectedIcon: {iconName: 'urpay-logo-white'},
    unSelectedIcon: {iconName: 'urpay-logo'},
  },
  {
    type: BENEFICIARIES_TYPE.LOCAL_BANK,
    label: {key: 'LocalBank.Tab'},
    selectedIcon: {iconName: 'bank-icon-white'},
    unSelectedIcon: {iconName: 'bank-icon'},
  },
  {
    type: BENEFICIARIES_TYPE.INTERNATIONAL,
    label: {key: 'International.Tab'},
    selectedIcon: {iconName: 'World'},
    unSelectedIcon: {iconName: 'World-banck'},
  },
  {
    type: BENEFICIARIES_TYPE.GLOBAL_WALLET,
    label: {key: 'WalletInternational.Tab'},
    selectedIcon: {iconName: 'RevampInternationalWallet'},
    unSelectedIcon: {iconName: 'RevampInternationalWallet'},
  },
];
// Using useFocusEffect in parent screens for refetching
export interface IBeneficiaryController {
  fetchData: (
    request: SectionListRequest
  ) => Promise<SectionListResponse<TBeneficiary | MusandEmployee>>;
  emptyViewProps?: IEmptyViewProps;
  errorViewProps?: IErrorViewProps;
  totalItems?: number;
  version?: string;

  headerActions?: TransferActionCardProps[];
  handlePress?: (item: TBeneficiariesTypes | MusandEmployee) => void;
  getBadgeIconName?: (item: TBeneficiariesTypes) => string | undefined;
  adBannerProps?: IAdBannerConfig;
  searchResultCount?: number;
  groupingFunction?: (data: (TBeneficiariesTypes | MusandEmployee)[]) => Section<TBeneficiariesTypes | MusandEmployee>[];
  canShowFrequentBeneficiary?: boolean;
}

export default function useController(
  refreshVersion?: number,
  searchValue?: string
) {
  const navigation = useNavigation();
  const route = useRoute();
  const {t} = useTranslation();
  const getBankImageFromCode = useBankImageFromCode();
  const initialFilterFromParams = (route.params as any)?.initialFilter;
  const isGlobalWalletFlow = (route.params as any)?.isGlobalWalletFlow;

  const {
    fetchData: fetchContactData,
    totalItems: contactCount,
    emptyViewProps: contactEmptyViewProps,
    errorViewProps: contactErrorViewProps,
    version: contactVersion,
    searchResultCount: contactSearchResultCount,
  } = useContactList({refreshVersion, searchValue});
  const {
    fetchData: fetchLocalTransferData,
    totalItems: totalLocalItems,
    emptyViewProps: localEmptyViewProps,
    errorViewProps: localErrorViewProps,
    version: localVersion,
    searchResultCount: localSearchResultCount,
  } = useBeneficiariesTransfer({refreshVersion, searchValue});

  const [selectedChip, setSelectedChip] = useState<TBeneficiary>(
    BENEFICIARY_CHIPS_CONFIG.some((chip) => chip.type === initialFilterFromParams)
      ? initialFilterFromParams
      : BENEFICIARIES_TYPE.CONTACT
  );
  const [searchResultCount, setSearchResultCount] = useState<number>(0);

  const internationalEmptyViewProps = useMemo(() => {
    return {
      iconName: 'RevampUserWorld',
      titleKey: {key: 'neopRemitt.NoInt.Title1'},
      subTitleKey: {key: 'neopRemitt.NoInt.Des1'},
    };
  }, []);

  const globalWalletEmptyViewProps = useMemo(() => {
    return {
      iconName: 'RevampInternationalWallet',
      titleKey: {key: 'neopRemitt.EmptyInt.Title'},
      subTitleKey: {key: 'neopRemitt.EmptyInt.Description'},
    };
  }, []);

  const localEmptySearchProps = useMemo(() => {
    return {
      iconName: 'localUser',
      titleKey: {key: 'NoResults.Title'},
      subTitleKey: {key: 'NoResults.Description'},
    };
  }, []);

  const contactEmptySearchProps = useMemo(() => {
    return {
      iconName: 'userUrpay',
      titleKey: {key: 'NoResults.Title'},
      subTitleKey: {key: 'NoResults.Description'},
    };
  }, []);

  const internationalEmptySearchProps = useMemo(() => {
    return {
      iconName: 'RevampUserWorld',
      titleKey: {key: 'NoResults.Title'},
      subTitleKey: {key: 'NoResults.Description'},
    };
  }, []);

  const globalWalletEmptySearchProps = useMemo(() => {
    return {
      iconName: 'RevampInternationalWallet',
      titleKey: {key: 'NoResults.Title'},
      subTitleKey: {key: 'NoResults.Description'},
    };
  }, []);

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () =>
      BENEFICIARY_CHIPS_CONFIG.map(({type, ...chip}) => ({
        ...chip,
        payload: type,
      })),
    []
  );

  const fetchData = useCallback(
    async (
      request?: SectionListRequest
    ): Promise<SectionListResponse<TBeneficiary>> => {
      const filterType = request?.filter || selectedChip;

      switch (filterType) {
        case BENEFICIARIES_TYPE.INTERNATIONAL:
        case BENEFICIARIES_TYPE.GLOBAL_WALLET:
        case BENEFICIARIES_TYPE.LOCAL_BANK: {
          const response = await fetchLocalTransferData({
            ...request,
            filter: filterType,
          });
          const dataCount = response?.data?.length || 0;
          setSearchResultCount(dataCount);
          return {data: response?.data, pagination: response?.pagination};
        }

        case BENEFICIARIES_TYPE.CONTACT: {
          const response = await fetchContactData({
            ...request,
            filter: filterType,
          });
          const urpayUsers = response?.data?.filter((c: any) => c.isURPay);
          const inviteUsers = response?.data?.filter((c: any) => !c.isURPay);
          const contactSections = BeneficiaryUtils.groupByLetter(urpayUsers!);

          if (inviteUsers?.length! > 0) {
            contactSections.push({
              title: 'Invite to urpay',
              data: inviteUsers!,
            });
          }

          const dataCount = response?.data?.length || 0;
          setSearchResultCount(dataCount);

          return {
            data: response?.data ? response?.data : [],
            pagination: undefined,
          };
        }
        default: {
          return {data: [], pagination: undefined};
        }
      }
    },

    [fetchContactData, fetchLocalTransferData, selectedChip]
  );
  const emptyViewProps = useMemo(() => {
    const isSearching = searchValue && searchValue.length > 0;
    const currentSearchResultCount =
      selectedChip === BENEFICIARIES_TYPE.CONTACT
        ? contactSearchResultCount
        : localSearchResultCount;
    const hasNoSearchResults = isSearching && currentSearchResultCount === 0;

    // When searching with no results - show tab-specific empty state
    if (hasNoSearchResults) {
      switch (selectedChip) {
        case BENEFICIARIES_TYPE.LOCAL_BANK:
          return localEmptySearchProps;
        case BENEFICIARIES_TYPE.CONTACT:
          return contactEmptySearchProps;
        case BENEFICIARIES_TYPE.INTERNATIONAL:
          return internationalEmptySearchProps;
        case BENEFICIARIES_TYPE.GLOBAL_WALLET:
          return globalWalletEmptySearchProps;
        default:
          return contactEmptySearchProps;
      }
    }

    // Otherwise show tab-specific empty state
    switch (selectedChip) {
      case BENEFICIARIES_TYPE.LOCAL_BANK:
        return localEmptyViewProps;
      case BENEFICIARIES_TYPE.CONTACT:
        return contactEmptyViewProps;
      case BENEFICIARIES_TYPE.INTERNATIONAL:
        return internationalEmptyViewProps;
      case BENEFICIARIES_TYPE.GLOBAL_WALLET:
        return globalWalletEmptyViewProps;
      default:
        return localEmptyViewProps;
    }
  }, [
    selectedChip,
    searchValue,
    contactSearchResultCount,
    localSearchResultCount,
    localEmptyViewProps,
    contactEmptyViewProps,
    internationalEmptyViewProps,
    globalWalletEmptyViewProps,
    localEmptySearchProps,
    contactEmptySearchProps,
    internationalEmptySearchProps,
    globalWalletEmptySearchProps,
  ]);

  const errorViewProps = useMemo(() => {
    switch (selectedChip) {
      case BENEFICIARIES_TYPE.LOCAL_BANK:
        return localErrorViewProps;
      case BENEFICIARIES_TYPE.CONTACT:
        return contactErrorViewProps;
      default:
        return localErrorViewProps;
    }
  }, [selectedChip, localErrorViewProps, contactErrorViewProps]);

  const version = useMemo(() => {
    switch (selectedChip) {
      case BENEFICIARIES_TYPE.LOCAL_BANK:
      case BENEFICIARIES_TYPE.INTERNATIONAL:
      case BENEFICIARIES_TYPE.GLOBAL_WALLET:
        return localVersion;
      case BENEFICIARIES_TYPE.CONTACT:
        return contactVersion;
      default:
        return localVersion;
    }
  }, [selectedChip, contactVersion, localVersion]);

  const initialIndex = useMemo(() => {
    return chipsList.findIndex((chip) => chip.payload === selectedChip);
  }, [selectedChip, chipsList]);

  const handleChipPress = useCallback((payload: any) => {
    setSelectedChip(payload);
  }, []);

  const getBadgeIconName = useCallback(
    (item: TBeneficiariesTypes) => {
      return BeneficiaryUtils.badgeIconName(item, getBankImageFromCode);
    },
    [getBankImageFromCode]
  );

  const handleBeneficiaryPress = useCallback(
    (item: TBeneficiariesTypes) => {
      const beneficiaryId = (item as any).beneficiaryId || (item as any).id;

      if (!beneficiaryId) {
        return;
      }

      // Detect beneficiary type
      const isLocal =
        (item as any).isLocal ||
        (item as any).type === 'LOCAL' ||
        selectedChip === BENEFICIARIES_TYPE.LOCAL_BANK;

      const isContact = selectedChip === BENEFICIARIES_TYPE.CONTACT;

      if (isLocal) {
        // Navigate to Local Beneficiary Details
        // @ts-ignore
        navigation.navigate(PrivateRoutes.BENEFICIARIES.DETAILS, {
          beneficiaryId,
        });
      } else if (isContact) {
        // Navigate to Contact Beneficiary Details
        // Pass full beneficiaryItem via route params
        // @ts-ignore
        navigation.navigate(BeneficiaryScreens.CONTACT_DETAILS, {
          beneficiaryItem: item,
        });
      } else {
          // @ts-ignore
          navigation.navigate(BeneficiaryScreens.INTERNATIONAL_DETAILS, {
            beneficiaryId,
            journeyMode: item?.globalWalletMto
              ? TransferJourneyMode.GLOBAL_WALLET
              : TransferJourneyMode.TRANSFER,
          });
      }
    },
    [navigation, selectedChip]
  );

  const handleInviteContact = useCallback(() => {
    // We don't know the receiver's device, so include both store links.
    const link = `IOS: ${Util.Constants.URPAY_DEEPLINK.IOS}\nAndroid: ${Util.Constants.URPAY_DEEPLINK.AOS}`;

    const title = t('InviteFriend.InviteYourFriend');
    const message = t('InviteFriend.shareMessage', {link});
    Util.Functions.Share(`${title}\n\n${message}`);
  }, [t]);

  return {
    fetchData,
    selectedChip,
    chipsList,
    emptyViewProps,
    errorViewProps,
    version,
    initialIndex,
    handleChipPress,
    groupingFunction: BeneficiaryUtils.groupByLetter,
    getBadgeIconName,
    handleBeneficiaryPress,
    handleInviteContact,
    isGlobalWalletFlow,
    searchResultCount,
  };
}
