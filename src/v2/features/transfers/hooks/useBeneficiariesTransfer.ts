import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { BeneficiaryUtils } from '../features/beneficiaries/util/functions';
import { useNavigation } from '@react-navigation/core';
import { DeviceEventEmitter } from 'react-native';
import { getGlobalWalletDefaultMtoCode } from '../utils/globalWallet';
import useBankImageFromCode from 'src/container/beneficiaryManagement/hooks/useBankImageFromCode';
import { TBeneficiariesTypes } from '../features/beneficiaries/types/index';

import {
  SectionListRequest,
  SectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import { SetToast } from 'urpay/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import {
  TBeneficiary,
  BENEFICIARIES_TYPE,
} from '../features/beneficiaries/util/constant';
import { IBeneficiaryController } from '../features/beneficiaries/screens/allBeneficiaries/useController';
import {
  LOCAL_BENEFICIARY_CHANGE_EVENT,
  INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
} from 'src/v2/features/transfers/constants';
import { Util } from 'urpay/utils/index';
import api from 'urpay/api';
import { beneficiaryService } from '../business';
import type { BENEFICIARY_STATUS } from '../api/Beneficiaries.types';
import { DEFAULT_PAGE_LIMIT } from '../components/beneficiaryFormFields/constants';
import { BeneficiaryScreens } from '../features/beneficiaries/types';
import { TransferJourneyMode } from '../features/internationalTransfer/types';

export interface UseBeneficiariesTransferOptions {
  refreshVersion?: number;
  searchValue?: string;
  filterPending?: boolean;
  states?: [BENEFICIARY_STATUS];
  selectedChip?: string;
}

export function useBeneficiariesTransfer(
  options?: UseBeneficiariesTransferOptions | number,
  filterPending?: boolean,
  states?: [BENEFICIARY_STATUS]
): IBeneficiaryController {
  const refreshVersion =
    typeof options === 'number' ? options : options?.refreshVersion;
  const searchValue =
    typeof options === 'object' ? options?.searchValue : undefined;
  const actualFilterPending =
    typeof options === 'number' ? filterPending : options?.filterPending;
  const actualStates = typeof options === 'number' ? states : options?.states;
  const selectedChip =
    typeof options === 'object' ? options?.selectedChip : undefined;

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [count, setCount] = useState(0);
  const [searchResultCount, setSearchResultCount] = useState<number>(0);
  const [version, setVersion] = useState(refreshVersion?.toString() || '');
  const invalidateCache = useRef(false);

  // Listen for beneficiary change events (both local and international)
  useEffect(() => {
    const localSub = DeviceEventEmitter.addListener(
      LOCAL_BENEFICIARY_CHANGE_EVENT,
      () => {
        invalidateCache.current = true;
        setVersion(new Date().toString());
      }
    );
    const internationalSub = DeviceEventEmitter.addListener(
      INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
      () => {
        invalidateCache.current = true;
        setVersion(new Date().toString());
      }
    );
    return () => {
      localSub.remove();
      internationalSub.remove();
    };
  }, []);

  // Update version when refreshVersion prop changes
  useEffect(() => {
    setVersion(refreshVersion?.toString() || '');
  }, [refreshVersion]);

  const handlePress = useCallback(
    async (item: any) => {
      const beneficiaryId = item.beneficiaryId || item.id;

      if (!beneficiaryId) {
        return;
      }

      if (selectedChip === BENEFICIARIES_TYPE.LOCAL_BANK) {
        const fullName = BeneficiaryUtils.GetFullName(
          item.firstName,
          item.lastName
        );
        const nameToUse =
          fullName ||
          item.fullName ||
          `${item.firstName || ''} ${item.lastName || ''}`.trim();
        const accountLike =
          item.accountNumber || item.partyId || item.mobile || undefined;
        // @ts-ignore
        navigation.navigate({
          name: PrivateRoutes.TRANSFERS.LOCAL_TRANSFER.LOCAL_TRANSFER,
          params: {
            beneficiaryId,
            beneficiaryName: nameToUse,
            beneficiaryAccount: accountLike,
            iban: item.iban,
            bankName: item.bankName || item?.bank?.name,
            bankCode: item.bank?.bankCode || item.bankCode,
          },
        });
      } else if (selectedChip === BENEFICIARIES_TYPE.INTERNATIONAL) {
        const journeyMode = TransferJourneyMode.TRANSFER;

        // @ts-ignore
        navigation.navigate(PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
          beneficiaryId,
          journeyMode,
        });
      } else if (selectedChip === BENEFICIARIES_TYPE.GLOBAL_WALLET) {
        const journeyMode = TransferJourneyMode.GLOBAL_WALLET;
        const selectedMtoId = await getGlobalWalletDefaultMtoCode(
          item.countryCode
        );
        // @ts-ignore
        navigation.navigate(PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
          beneficiaryId,
          journeyMode,
          selectedMtoId,
        });
      } else {
        // @ts-ignore
        navigation.navigate(PrivateRoutes.BENEFICIARIES.ALL, {
          screen: PrivateRoutes.BENEFICIARIES.INTERNATIONAL_DETAILS,
          params: { beneficiaryId },
        });
      }
    },
    [navigation, selectedChip]
  );

  const handleAddBeneficiary = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.BENEFICIARIES.ALL, {
      screen: PrivateRoutes.BENEFICIARIES.ADD,
    });
  }, [navigation]);

  const handleAddInternationalBeneficiary = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.BENEFICIARIES.ALL, {
      screen: PrivateRoutes.BENEFICIARIES.ADD_INTERNATIONAL,
    });
  }, [navigation]);

  const handleAddWalletInternationalBeneficiary = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.BENEFICIARIES.ALL, {
      screen: BeneficiaryScreens.INTERNATIONAL_ADD_GLOBAL_WALLET,
      params: { isGlobalWalletFlow: true },
    });
  }, [navigation]);

  const handlePriceEstimator = useCallback(() => {
    // @ts-ignore
    navigation.navigate(PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
      journeyMode: TransferJourneyMode.ESTIMATOR,
    });
  }, [navigation]);

  const handleRecentTransfers = useCallback(() => {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    const dateFrom = oneMonthAgo.toISOString().split('T')[0];
    const dateTo = new Date().toISOString().split('T')[0];
    // @ts-ignore
    navigation.navigate(PrivateRoutes.DASHBOARD.AllTransactionList, {
      header: { subtitle: null },
      hideBanner: true,
      hideAccountStatement: true,
      filters: { available: [] },
      params: { dateFrom, dateTo, isInternationalTransactionsRequired: true },
    });
  }, [navigation]);

  const fetchData = useCallback(
    async (
      request: SectionListRequest
    ): Promise<SectionListResponse<TBeneficiary>> => {
   
      let activeFilter = request?.filter || selectedChip;
      const isWalletInternational =
        activeFilter === BENEFICIARIES_TYPE.GLOBAL_WALLET;
       
      activeFilter = isWalletInternational ? "INTERNATIONAL": activeFilter || 'LOCAL';

      const shouldInvalidateCache = invalidateCache.current;
      invalidateCache.current = false;

      const response = await beneficiaryService.getBeneficiaries({
        status: actualStates,
        isGlobalWallet: isWalletInternational ? true : undefined,
        accountHolderName: request?.search,
        limit: DEFAULT_PAGE_LIMIT,
        offset: request?.pagination?.offset || 0,
        type: activeFilter,
        ...(isWalletInternational
          ? {
              deliveryOptionList: [
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                  .WALLET_TRANSFER,
              ],
            }
          : {}),
      }, shouldInvalidateCache);

      if (response.withError === true) {
        dispatch(SetToast(api.getErrorMessage(response.errorCode), 'danger'));
        throw new Error(response.errorCode);
      }

      const filterType = activeFilter || BENEFICIARIES_TYPE.LOCAL_BANK;
      const isLocalTransfer =
        filterType === BENEFICIARIES_TYPE.LOCAL_BANK || filterType === 'LOCAL';

      // Support both legacy `beneficiariesList` and new `beneficiaries` keys
      const body: any = response.body || {};
      let beneficiaries = body.beneficiariesList || body.beneficiaries || [];
      beneficiaries = beneficiaries.filter(Boolean);

      let filteredBeneficiaries = beneficiaries;

      // Apply status filtering for local transfers
      if (actualFilterPending) {
        // Transfer dashboard: only show ACTIVE beneficiaries
        filteredBeneficiaries = beneficiaries.filter(
          (beneficiary: any) => beneficiary.status === 'ACTIVE'
        );
      } else {
        // All beneficiaries screen: show ACTIVE and PENDING, exclude INACTIVE
        filteredBeneficiaries = beneficiaries.filter(
          (beneficiary: any) =>
            beneficiary.status === 'ACTIVE' || beneficiary.status
        );
      }

      setCount(filteredBeneficiaries.length);
      setSearchResultCount(filteredBeneficiaries.length);

      return {
        data: beneficiaries,
        pagination: {
          total: response.body.count,
        },
      };
    },
    [dispatch, actualFilterPending, actualStates, selectedChip]
  );

  const headerActions = useMemo(() => {
    switch (selectedChip) {
      case BENEFICIARIES_TYPE.INTERNATIONAL:
        return [
          {
            title: { key: 'AddNewBeneficiary.Button' },
            iconName: 'userAdd_revamp',
            onPress: handleAddInternationalBeneficiary,
          },
          {
            title: { key: 'PriceEstimator.Button' },
            iconName: 'posArrowV2',
            onPress: handlePriceEstimator,
          },
          {
            title: { key: 'RecentTransfers.Button' },
            iconName: 'RecentTransfers',
            onPress: handleRecentTransfers,
          },
        ];
      case BENEFICIARIES_TYPE.GLOBAL_WALLET:
        return [
          {
            title: { key: 'AddNewBeneficiary.Button' },
            subtitle: { key: 'neopRemitt.TransB.Des2' },
            iconName: 'userAdd_revamp',
            onPress: handleAddWalletInternationalBeneficiary,
            ishorizontal: true,
          },
        ];
      default:
        return [
          {
            title: { key: 'AddNewBeneficiary.Button' },
            subtitle: { key: 'neopRemitt.TransB.Des1' },
            iconName: 'userAdd_revamp',
            onPress: handleAddBeneficiary,
            ishorizontal: true,
          },
        ];
    }
  }, [
    selectedChip,
    handleAddBeneficiary,
    handleAddInternationalBeneficiary,
    handleAddWalletInternationalBeneficiary,
    handlePriceEstimator,
    handleRecentTransfers,
  ]);

  const emptyViewProps = useMemo(() => {
    switch (selectedChip) {
      case BENEFICIARIES_TYPE.INTERNATIONAL:
        return {
          iconName: 'RevampUserWorld',
          titleKey: { key: 'neopRemitt.NoInt.Title1' },
          subTitleKey: { key: 'neopRemitt.NoInt.Des1' },
        };
      case BENEFICIARIES_TYPE.GLOBAL_WALLET:
        return {
          iconName: 'RevampInternationalWallet',
          titleKey: { key: 'neopRemitt.EmptyInt.Title' },
          subTitleKey: { key: 'neopRemitt.EmptyInt.Description' },
        };
      default:
        return {
          iconName: 'localUser',
          titleKey: { key: 'neopRemit.Transferto.Title1' },
          subTitleKey: { key: 'neopRemit.Transferto.Des1' },
        };
    }
  }, [selectedChip]);

  const errorViewProps = useMemo(() => {
    return {
      iconName: 'Warning',
      titleLabel: {key:'neopRemitt.Beneficiaries.Error.Title'}, // needs translation, and no figma for it.
      subTitleLabel: {key:'neopRemitt.Beneficiaries.Error.SubTitle'},
      cta: {
        iconName: 'reloadArrow',
        label: { key: 'General.Retry' },
        onPress: () => setVersion(new Date().toString()),
      },
    };
  }, []);

  const getBankImageFromCode = useBankImageFromCode();

  const getBadgeIconName = useCallback(
    (item: TBeneficiariesTypes) =>
      BeneficiaryUtils.badgeIconName(item, getBankImageFromCode),
    [getBankImageFromCode]
  );

  return {
    fetchData,
    emptyViewProps,
    errorViewProps,
    totalItems: count,
    version,
    searchResultCount,
    headerActions,
    groupingFunction: BeneficiaryUtils.groupByLetter,
    handlePress,
    getBadgeIconName,
    canShowFrequentBeneficiary: true,
  };
}
