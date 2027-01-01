import {useCallback, useRef, useState, useMemo, useEffect} from 'react';
import {
  AmountFilterValue,
  CardFilterValue,
  DateFilterValue,
  FilterOption,
  FilterValue,
  TransactionTypeFilterValue,
} from './type';
import {DateFilterSheetRef} from 'src/v2/features/transactions/components/template/sheets/dateFilterSheet';
import {IAmountFilterSheetRef} from 'src/v2/features/transactions/components/template/sheets/amountFilterSheet';
import {ICardFilterSheetRef} from 'src/v2/features/transactions/components/template/sheets/cardFilterSheet';
import {IBeneficiaryFilterSheetRef} from 'src/v2/features/transactions/components/template/sheets/beneficiaryFilterSheet';
import moment from 'moment';
import {t} from 'i18next';
import {ITypeFilterSheetRef} from 'src/v2/features/transactions/components/template/sheets/typeFilterSheet';
import {BeneficiaryFilterValue} from './type';
import {
  TRANSACTION_CATEGORIES,
  TransactionCategoryOption,
  CARD_PRODUCT_CODE_TO_NAME,
} from 'src/v2/features/transactions/constants/constants';
import remoteConfig from 'urpay/utils/remoteConfig';
import {
  MAX_PRICE_RANGE,
  MIN_PRICE_RANGE,
} from 'src/v2/components/molecules/amountSlider/useController';
import {SectionListRequest, SectionListResponse} from 'src/v2/components/organisms/screenSectionList';
import {BeneficiaryItem} from 'src/v2/features/transactions/components/template/sheets/beneficiaryFilterSheet';

interface UseSearchFilterControllerProps {
  onFiltersChange: (filters: FilterValue[]) => void;
  initialFilterValues?: FilterValue[];
  currentFilters?: FilterValue[];
  cardData?: Array<{id: string; icon: string; label: string; cardProduct?: {productCode: string}}>;
  beneficiaryGlobalWalletFetchData?: (request: SectionListRequest) => Promise<SectionListResponse<BeneficiaryItem>>;
  beneficiaryLocalFetchData?: (request: SectionListRequest) => Promise<SectionListResponse<BeneficiaryItem>>;
  beneficiaryInternationalFetchData?: (request: SectionListRequest) => Promise<SectionListResponse<BeneficiaryItem>>;
}

const useSearchFilterController = ({
  onFiltersChange,
  initialFilterValues,
  currentFilters,
  cardData = [],
  beneficiaryGlobalWalletFetchData,
  beneficiaryLocalFetchData,
  beneficiaryInternationalFetchData,
}: UseSearchFilterControllerProps) => {
  const [activeFilters, setActiveFilters] = useState<
    Record<string, FilterValue>
  >(() => {
    const filtersToUse = currentFilters || initialFilterValues || [];
    const initial: Record<string, FilterValue> = {};
    filtersToUse.forEach((filter) => {
      initial[filter.key] = filter;
    });
    return initial;
  });

  useEffect(() => {
    if (!currentFilters) return;

    const newActiveFilters: Record<string, FilterValue> = {};
    currentFilters.forEach((filter) => {
      newActiveFilters[filter.key] = filter;
    });

    const currentKeys = Object.keys(activeFilters).sort();
    const newKeys = Object.keys(newActiveFilters).sort();
    const keysChanged = JSON.stringify(currentKeys) !== JSON.stringify(newKeys);
    const valuesChanged = JSON.stringify(activeFilters) !== JSON.stringify(newActiveFilters);

    if (keysChanged || valuesChanged) {
      setActiveFilters(newActiveFilters);
    }
  }, [currentFilters]);

  const typeFilterRef = useRef<ITypeFilterSheetRef>(null);
  const dateFilterRef = useRef<DateFilterSheetRef>(null);
  const amountFilterRef = useRef<IAmountFilterSheetRef>(null);
  const cardFilterRef = useRef<ICardFilterSheetRef>(null);
  const beneficiaryFilterRef = useRef<IBeneficiaryFilterSheetRef>(null);
  const [activeBeneficiaryFilterType, setActiveBeneficiaryFilterType] = useState<string>('beneficiary');
  const activeBeneficiaryFilterTypeRef = useRef<string>('beneficiary');

  // Get the appropriate beneficiary fetchData function based on filter type
  const getBeneficiaryFetchData = useCallback((filterType: string) => {
    if (filterType === 'beneficiaryLocal') {
      return beneficiaryLocalFetchData;
    }
    if (filterType === 'beneficiaryInternational') {
      return beneficiaryInternationalFetchData;
    }
    if (filterType === 'beneficiaryWalletInternational') {
      return beneficiaryGlobalWalletFetchData;
    }
    // Default to global wallet for legacy 'beneficiary' type
    return beneficiaryGlobalWalletFetchData;
  }, [beneficiaryGlobalWalletFetchData, beneficiaryLocalFetchData, beneficiaryInternationalFetchData]);

  const handleFilterPress = useCallback((option: FilterOption) => {
    const currentFilter = activeFilters[option.type];
    
    switch (option.type) {
      case 'date': {
        const dateValue = currentFilter?.value as {fromDate?: string; toDate?: string} | undefined;
        if (dateValue?.fromDate || dateValue?.toDate) {
          (dateFilterRef.current as any)?.open?.(dateValue.fromDate, dateValue.toDate);
        } else {
          dateFilterRef.current?.open();
        }
        break;
      }
      case 'amount': {
        const amountValue = currentFilter?.value as {min?: number; max?: number} | undefined;
        amountFilterRef.current?.open(amountValue);
        break;
      }
      case 'cardType':
        cardFilterRef.current?.open();
        break;
      case 'transactionType':
        typeFilterRef.current?.open();
        break;
      case 'beneficiary':
      case 'beneficiaryLocal':
      case 'beneficiaryInternational':
      case 'beneficiaryWalletInternational': {
        // Update ref synchronously so it's available immediately
        activeBeneficiaryFilterTypeRef.current = option.type;
        setActiveBeneficiaryFilterType(option.type);
        // Get currently selected beneficiary ID for this filter type
        const currentFilter = activeFilters[option.type];
        const selectedId = currentFilter?.value 
          ? (currentFilter.value as BeneficiaryFilterValue).selectedIds?.[0]
          : undefined;
        // Delay opening to ensure state has updated and correct fetchData is used
        // Pass filterType to sheet so it can return it on confirm
        setTimeout(() => {
          beneficiaryFilterRef.current?.open(selectedId, option.type);
        }, 100);
        break;
      }
      default:
        break;
    }
  }, [activeFilters]);

  const updateAndNotify = useCallback(
    (key: string, value: FilterValue['value'], displayValue?: string) => {
      setActiveFilters((prev) => {
        const newFilters = {...prev};
        if (
          value &&
          (typeof value !== 'object' || Object.keys(value).length > 0) &&
          !(Array.isArray(value) && value.length === 0)
        ) {
          newFilters[key] = {key, value, displayValue};
        } else {
          delete newFilters[key];
        }
        onFiltersChange(Object.values(newFilters));
        return newFilters;
      });
    },
    [onFiltersChange]
  );

  const handleTypeConfirm = useCallback(
    (selectedIds: string[]) => {
      const key = 'transactionType';
      const value: TransactionTypeFilterValue = {
        selectedIds: selectedIds,
      };
      let displayValue: string | undefined;
      if (selectedIds.length === 1) {
        const category = TRANSACTION_CATEGORIES.find((cat) => cat.value === selectedIds[0]);
        // category.label is a translation key, must be resolved before rendering as plain text

        displayValue = category?.label ? t(category.label) : selectedIds[0];
      } else if (selectedIds.length > 1) {
        displayValue = `${selectedIds.length} Types`;
      }
      updateAndNotify(key, value, displayValue);
    },
    [updateAndNotify]
  );

  const handleDateConfirm = useCallback(
    (fromDate?: string, toDate?: string) => {
      const key = 'date';
      const value: DateFilterValue = {fromDate, toDate};
      const displayValue =
        fromDate && toDate
          ? `${moment(fromDate).format('DD.MM.YYYY')} - ${moment(toDate).format('DD.MM.YYYY')}`
          : fromDate
            ? `${moment(fromDate).format('DD.MM.YYYY')}`
            : toDate
              ? `${moment(toDate).format('DD.MM.YYYY')}`
              : undefined;
      updateAndNotify(key, value, displayValue);
    },
    [updateAndNotify]
  );

  const handleAmountConfirm = useCallback(
    (filter: {min: number; max: number}) => {
      const key = 'amount';
      
      // Check if values are default (no filter applied)
      // If min is the default minimum and max is MAX_PRICE_RANGE, treat as no filter
      const isDefaultFilter =
        filter.min === MIN_PRICE_RANGE && filter.max === MAX_PRICE_RANGE;
      
      if (isDefaultFilter) {
        // Remove the filter
        updateAndNotify(key, undefined, undefined);
        return;
      }
      
      // Build the value - include all values, even 0 (0 is a valid minimum)
      // Only exclude if max is the default MAX_PRICE_RANGE (meaning no upper limit set)
      const value: AmountFilterValue = {
        min: filter.min !== undefined ? filter.min : undefined,
        max: filter.max < MAX_PRICE_RANGE ? filter.max : undefined,
      };
      
      // If both are undefined, remove the filter
      if (value.min === undefined && value.max === undefined) {
        updateAndNotify(key, undefined, undefined);
        return;
      }
      
      // Build display value
      let displayValue: string | undefined;
      if (value.min !== undefined && value.max !== undefined) {
        displayValue = `${value.min} SAR - ${value.max} SAR`;
      } else if (value.min !== undefined) {
        displayValue = `From ${value.min} SAR`;
      } else if (value.max !== undefined) {
        displayValue = `Up to ${value.max} SAR`;
      }
      
      updateAndNotify(key, value, displayValue);
    },
    [updateAndNotify]
  );

  const handleCardConfirm = useCallback(
    (selectedIds: string[]) => {
      const key = 'cardType';
      const value: CardFilterValue = {selectedIds};
      let displayValue: string | undefined;
      
      if (selectedIds.length === 0) {
        displayValue = undefined;
      } else {
        // Get card names for all selected cards
        const selectedCards = selectedIds
          .map(id => cardData.find((c) => c.id === id))
          .filter(Boolean);
        
        if (selectedCards.length === 1) {
          const card = selectedCards[0];
          if (card?.cardProduct?.productCode) {
            displayValue = CARD_PRODUCT_CODE_TO_NAME[card.cardProduct.productCode] || card.label || 'Card';
          } else {
            displayValue = card?.label || 'Card';
          }
        } else if (selectedCards.length > 1) {
          // Show card names separated by comma
          const cardNames = selectedCards
            .map(card => {
              if (card?.cardProduct?.productCode) {
                return CARD_PRODUCT_CODE_TO_NAME[card.cardProduct.productCode] || card.label || 'Card';
              }
              return card?.label || 'Card';
            })
            .filter(Boolean);
          
          // If we have names, show them; otherwise show count
          if (cardNames.length > 0) {
            displayValue = cardNames.join(', ');
          } else {
            displayValue = `${selectedCards.length} Cards`;
          }
        }
      }
      
      updateAndNotify(key, value, displayValue);
    },
    [updateAndNotify, cardData]
  );

  const handleBeneficiaryConfirm = useCallback(
    (selectedId: string | null, selectedName?: string, filterType?: string) => {
      // Use filterType from the sheet if available, otherwise fallback to ref
      const key = filterType || activeBeneficiaryFilterTypeRef.current;
      
      // Convert single ID to array format for BeneficiaryFilterValue
      const selectedIds = selectedId ? [selectedId] : [];
      const value: BeneficiaryFilterValue = {selectedIds};
      const displayValue: string | undefined = selectedName || (selectedId ? '1 Beneficiary' : undefined);
      
      // If no selection, remove the filter
      if (!selectedId) {
        updateAndNotify(key, undefined, undefined);
      } else {
        updateAndNotify(key, value, displayValue);
      }
    },
    [updateAndNotify]
  );

  const clearFilter = useCallback(
    (key: string) => {
      if (key === 'date') {
        dateFilterRef.current?.reset();
      } else if (key === 'amount') {
        amountFilterRef.current?.reset();
      } else if (key === 'cardType') {
        cardFilterRef.current?.reset();
      } else if (key === 'transactionType') {
        typeFilterRef.current?.reset();
      } else if (key === 'beneficiary' || key === 'beneficiaryLocal' || key === 'beneficiaryInternational' || key === 'beneficiaryWalletInternational') {
        beneficiaryFilterRef.current?.reset();
      }

      setActiveFilters((prev) => {
        const newFilters = {...prev};
        delete newFilters[key];
        onFiltersChange(Object.values(newFilters));
        return newFilters;
      });
    },
    [onFiltersChange]
  );

  const getDisplayValue = useCallback(
    (key: string) => activeFilters[key]?.displayValue,
    [activeFilters]
  );

  const isFilterActive = useCallback(
    (filterType: string) => {
      const displayValue = getDisplayValue(filterType);
      return (
        displayValue !== null &&
        displayValue !== undefined &&
        displayValue !== ''
      );
    },
    [getDisplayValue]
  );

  // Get current beneficiary fetchData function based on active filter type
  const currentBeneficiaryFetchData = useMemo(() => {
    return getBeneficiaryFetchData(activeBeneficiaryFilterType);
  }, [getBeneficiaryFetchData, activeBeneficiaryFilterType]);

  return {
    handleFilterPress,
    handleTypeConfirm,
    handleDateConfirm,
    handleAmountConfirm,
    handleCardConfirm,
    handleBeneficiaryConfirm,
    clearFilter,
    getDisplayValue,
    isFilterActive,
    dateFilterRef,
    amountFilterRef,
    cardFilterRef,
    typeFilterRef,
    beneficiaryFilterRef,
    currentBeneficiaryFetchData,
    activeBeneficiaryFilterType,
  };
};

export default useSearchFilterController;
