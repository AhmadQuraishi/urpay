import React, {useCallback, useRef, useState, useMemo, memo} from 'react';
import {View} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/core';
import {useSelector} from 'react-redux';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {useStyle} from 'src/Theme/useStyle';
import style from './style';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';
import {CashbackBanner} from 'src/container/dashboard/components';
import {Util} from 'urpay/utils/index';
import CellView from 'src/v2/components/molecules/cellView';
import {CellViewRenderData} from 'src/v2/features/transactions/apis/transactions.types';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import Button from 'src/v2/components/atoms/button';
import AccountStatementSheet, {
  AccountStatementSheetRef,
} from 'src/v2/features/transactions/components/template/sheets/accountStatementSheet';
import PreviewSoAModal from '../../components/modal/PreviewSoAModal';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import Header from 'src/v2/components/atoms/header';
import {HEADER_STYLES} from 'src/v2/components/atoms/header/constants';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {TransactionsListParams, Navigation} from './types';
import {useFilterManager} from './hooks/useFilterManager';
import {createStrategy} from './strategies';
import useTransactionController from './useController';
import {DEFAULT_FILTERS, FILTER_TYPE_MAP} from './constants';
import {FilterOption} from '../../components/molecules/searchFilterBar/type';

const TransactionsList = () => {
  const route = useRoute();
  const navigation = useNavigation<Navigation>();
  const viewStyle = useStyle(style);
  const userWallets = useSelector(getUserWallets);

  // Extract route params - no need for memoization as route.params is stable
  const params = (route.params as TransactionsListParams) || {};

  // Support for kid wallet number (family accounts) - extract from route params
  const walletNum = route.params?.params?.walletNum as string | undefined;

  // Determine wallet ID (kid wallet takes precedence, then first user wallet)
  const walletId = walletNum || userWallets?.[0]?.id || '';
  
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const enabledFilters = useMemo(() => {
    if (
      params.filters === undefined ||
      params.filters.available === undefined
    ) {
      return DEFAULT_FILTERS;
    }
    return params.filters.available;
  }, [params.filters]);

  // Initialize filter manager without beneficiary data first
  const {
    filters,
    apiParams,
    currentFilterValues: initialFilterValues,
    applyFilters,
    resetFilters,
    hasActiveFilters,
  } = useFilterManager(params);

  const {
    fetchData,
    cardData,
    beneficiaryLocalData,
    beneficiaryInternationalData,
    beneficiaryGlobalWalletData,
    getBeneficiaryFetchData,
    groupingFunction,
    emptyViewProps,
    version,
    transactions,
  } = useTransactionController({
    apiParams,
    hasFilters: hasActiveFilters,
    walletId,
    enabledFilters,
  });

  const strategy = useMemo(() => {
    return createStrategy(params, {
      navigation,
      walletId,
      selectedTransactionId,
      setSelectedTransactionId,
      transactions: transactions || [],
    });
  }, [params, navigation, walletId, selectedTransactionId, transactions]);

  const shouldShowResetAction = useMemo(() => {
    // In selection mode (when an action is provided) we hide the reset button
    // to avoid any side‑effects related to selection / filters reset.
    if (params.action) {
      return false;
    }

    const hasSelection = !!selectedTransactionId;
    const resetEnabled = params.header?.showResetAction !== false;
    return hasSelection && resetEnabled;
  }, [selectedTransactionId, params.header?.showResetAction, params.action]);

  /**
   * Handle reset action - clears selection and filters (if in selection mode)
   */
  const handleReset = useCallback(() => {
    setSelectedTransactionId(null);
    // Only reset filters if we're in selection mode (action exists)
    if (params.action) {
      resetFilters();
    }
  }, [setSelectedTransactionId, resetFilters, params.action]);

  // Refs for account statement sheets
  const sheetRef = useRef<AccountStatementSheetRef>(null);
  const previewSliderRef = useRef<BottomSheetRef>(null);

  const [pdfUrl, setPdfUrl] = useState<string>('');
  const [pdfHeaderTitle, setPdfHeaderTitle] = useState<string>(
    'URPAY_Bank_Statement.pdf'
  );

  const handlePdfGenerated = useCallback(
    (pdfGeneratedUrl: string, title: string) => {
      setPdfUrl(pdfGeneratedUrl);
      setPdfHeaderTitle(title);
      previewSliderRef.current?.open();
    },
    []
  );

  const handleAccountStatementPress = useCallback(() => {
    sheetRef.current?.open();
  }, []);

  const headerProps = useMemo(() => {
    const rightActions: any[] = [];

    if (shouldShowResetAction) {
      rightActions.push({
        label: {key: 'Reset'},
        onPress: handleReset,
        type: 'text',
      });
    }

    if (!params.hideAccountStatement) {
      rightActions.push({
        iconName: 'documentWithArrow' as const,
        iconSize: 20,
        iconColor: viewStyle.content_action,
        onPress: handleAccountStatementPress,
      });
    }

    return {
      headerLabel: params.header?.title || {key: 'neopCards.TransTT.Title1'},
      subTitleLabel:
        params.header?.subtitle !== undefined
          ? params.header?.subtitle
          : {key: 'neopCards.TransTT.Des1'},
      closeIndicator: 'POP' as const,
      rightActions,
    };
  }, [
    params,
    shouldShowResetAction,
    handleReset,
    handleAccountStatementPress,
    viewStyle,
  ]);

  const bannerProps = useMemo(
    () =>
      !params.hideBanner
        ? {
            style: viewStyle.bannerStyle,
            component: (
              <EntitlementWrapper
                pageKey={
                  Util.Constants.ITEM_ENTITLEMENTS.TRANSACTIONS_CASH_BACKS
                }>
                <CashbackBanner />
              </EntitlementWrapper>
            ),
          }
        : undefined,
    [params.hideBanner, viewStyle.bannerStyle]
  );

  // Update currentFilterValues with beneficiary names when beneficiary data is available
  const currentFilterValues = useMemo(() => {
    if (!filters.beneficiaryId) {
      return initialFilterValues;
    }

    // Look up beneficiary name for display
    const allBeneficiaries = [
      ...(beneficiaryGlobalWalletData || []),
      ...(beneficiaryLocalData || []),
      ...(beneficiaryInternationalData || []),
    ];

    const beneficiary = allBeneficiaries.find(
      (b) => b.id === filters.beneficiaryId
    );
    if (beneficiary) {
      // Update the filter value with display name
      return initialFilterValues.map((filter) => {
        if (
          (filter.key === 'beneficiaryLocal' ||
            filter.key === 'beneficiaryInternational' ||
            filter.key === 'beneficiaryGlobalWallet') &&
          filter.value &&
          (filter.value as any).selectedIds?.includes(filters.beneficiaryId)
        ) {
          return {
            ...filter,
            displayValue: beneficiary.name,
          };
        }
        return filter;
      });
    }

    return initialFilterValues;
  }, [
    initialFilterValues,
    filters.beneficiaryId,
    beneficiaryGlobalWalletData,
    beneficiaryLocalData,
    beneficiaryInternationalData,
  ]);

  const searchFilterProps = useMemo(() => {
    const available = enabledFilters;

    const filterOptions = available
      .map((filter) => {
        const option = FILTER_TYPE_MAP[filter];
        if (!option) return null;

        // Hide card filter if no card data available
        if (filter === 'CARD' && (!cardData || cardData.length === 0)) {
          return null;
        }

        // Show beneficiary local filter if it's enabled
        // Only hide if no data AND international is not also enabled

        if (filter === 'BENEFICIARY_INTERNATIONAL') {
          const hasInternational = enabledFilters.includes(
            'BENEFICIARY_INTERNATIONAL'
          );
          const hasLocalData =
            beneficiaryLocalData && beneficiaryLocalData.length > 0;
          // // If both are enabled, show both filters (even if one has no data, merged data will be used)
          // if (!hasInternational && !hasLocalData) {
          //   return null;
          // }
        }

        // Show beneficiary international filter if it's enabled
        // Only hide if no data AND local is not also enabled
        if (filter === 'BENEFICIARY_LOCAL') {
          const hasLocal = enabledFilters.includes('BENEFICIARY_LOCAL');
          // const hasInternationalData = beneficiaryInternationalData && beneficiaryInternationalData.length > 0;
          // // If both are enabled, show both filters (even if one has no data, merged data will be used)
          // if (!hasLocal && !hasInternationalData) {
          //   return null;
          // }
        }

        return option;
      })
      .filter((option): option is FilterOption => option !== null);

    if (filterOptions.length === 0) {
      return undefined;
    }

    const disabled = params.filters?.disabled || [];
    const disableFilters = {
      disableType: disabled.includes('TRANSACTION_TYPE'),
      disableCard: disabled.includes('CARD'),
      disableAmount: disabled.includes('AMOUNT'),
      disableDate: disabled.includes('DATE'),
      disableBeneficiary:
        disabled.includes('BENEFICIARY_LOCAL') ||
        disabled.includes('BENEFICIARY_INTERNATIONAL'),
    };

    return {
      filterOptions,
      cardData: enabledFilters.includes('CARD') ? cardData : [],
      beneficiaryGlobalWalletFetchData: enabledFilters.includes(
        'BENEFICIARY_GLOBAL_WALLET'
      )
        ? getBeneficiaryFetchData('GLOBAL_WALLET')
        : undefined,
      beneficiaryLocalFetchData: enabledFilters.includes('BENEFICIARY_LOCAL')
        ? getBeneficiaryFetchData('LOCAL')
        : undefined,
      beneficiaryInternationalFetchData: enabledFilters.includes(
        'BENEFICIARY_INTERNATIONAL'
      )
        ? getBeneficiaryFetchData('INTERNATIONAL')
        : undefined,
      onFiltersChange: (filterValues: any[]) =>
        applyFilters(filterValues, cardData),
      currentFilters: currentFilterValues,
      disableFilters,
    };
  }, [
    params.filters,
    cardData,
    getBeneficiaryFetchData,
    enabledFilters,
    applyFilters,
    currentFilterValues,
  ]);

  const keyExtractor = useCallback(
    (item: CellViewRenderData, index: number) =>
      `${item?.id || index}${item?.isCashbackReward ? '_cashback' : ''}`,
    []
  );

  const renderItem = useCallback(
    (
      item: CellViewRenderData,
      index: number,
      section: Section<CellViewRenderData>
    ) => {
      const isSelectionMode = strategy.shouldEnableSelection();
      const isSelected = isSelectionMode && selectedTransactionId === item.id;
      const isCashbackReward = !!item.isCashbackReward;

      return (
        <CellView
          onPress={
            isSelectionMode ? undefined : () => strategy.onItemPress(item)
          }
          noBorderRadius={true}
          id={item.id}
          title={item.title}
          subtitle={item.subTitle}
          amount={`${item.amount}`}
          currency={item.currency}
          amountColor={
            item.type === 'CREDIT'
              ? viewStyle.content_positive
              : viewStyle.content_negative
          }
          avatar={{
            badgeSize: 'small',
            iconName: item.icon.icon,
            fill: item?.icon?.color || viewStyle.iconColor,
            backgroundColor: item.icon.bg,
            textColor: item?.icon?.color,
            size: 'small',
            text:
              item.logoType === 'text'
                ? item?.title?.charAt(0) ||
                  item?.transactionRequestType?.charAt(0) ||
                  ''
                : '',
            badgeIconName: item.badgeIconName,
            badgeCountryCode: item.badgeCountryCode,
          }}
          radioButtonProps={
            strategy.shouldShowRadioButtons() && !isCashbackReward
              ? {
                  id: item.id,
                  selected: isSelected,
                  onSelect: () => strategy.onItemPress(item),
                  radioPosition: 'start',
                }
              : undefined
          }
        />
      );
    },
    [strategy, selectedTransactionId, viewStyle]
  );

  const renderSectionHeader = useCallback(
    (section: Section<CellViewRenderData>) => (
      <Header
        label={section.title ?? ''}
        headerStyle={HEADER_STYLES.SECTION_LIST}
      />
    ),
    []
  );

  const footerProps = useMemo(() => {
    if (!strategy.shouldShowFooterAction()) return undefined;

    return {
      primaryButton: {
        label: params.action?.label || {key: 'Select'},
        onPress: () => strategy.onActionPress?.(),
        disabled: strategy.isActionDisabled?.() ?? false,
      },
    };
  }, [strategy, params.action]);


  return (
    <ScreenWithSectionList<CellViewRenderData>
      headerProps={headerProps}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      bannerProps={bannerProps}
      searchFilterProps={searchFilterProps}
      refreshable={true}
      emptyViewProps={emptyViewProps}
      errorViewProps={{
        iconName: 'Warning2',
        titleLabel: {key: 'neopMusaned.Technical.Title'},
        subTitleLabel: {key: 'IntTransfer.TransferOptions.ErrorMessage'},
      }}
      version={version}
      footerProps={footerProps}>
      {!params.hideAccountStatement && (
        <>
          <AccountStatementSheet
            ref={sheetRef}
            onPdfGenerated={handlePdfGenerated}
          />
          <PreviewSoAModal
            headerTitle={pdfHeaderTitle}
            link={pdfUrl}
            ref={previewSliderRef}
          />
        </>
      )}
    </ScreenWithSectionList>
  );
};

export default memo(TransactionsList);
