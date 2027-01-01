import {useMemo, useCallback, useState, useEffect} from 'react';
import {TransactionsListParams, TransactionFilters} from '../types';
import {TransactionHistoryRequest} from '../../../apis/transactions.types';
import {FilterValue} from '../../../components/molecules/searchFilterBar/type';
import {
  parseDateWithFormat,
  dateFormatter,
} from 'src/util/dateUtil';
import moment from 'moment';
import {MAX_PRICE_RANGE} from 'src/v2/components/molecules/amountSlider/useController';
import {useTranslation} from 'react-i18next';
import {
  TRANSACTION_CATEGORIES,
  CARD_PRODUCT_CODE_TO_ENUM,
  CARD_ENUM_TO_NAME,
} from '../../../constants/constants';

const DATE_FORMATS = ['DD/MM/YYYY', 'DD.MM.YYYY', 'YYYY/MM/DD', 'YYYY-MM-DD'] as const;

const parseDateToISO = (dateString: string): string | undefined => {
  if (!dateString) return undefined;
  
  const normalizedDate = dateString.replace(/\//g, '.');
  const parsed = parseDateWithFormat(normalizedDate, 'DD.MM.YYYY');
  
  if (parsed.isValid()) {
    return parsed.toISOString();
  }
  
  for (const format of DATE_FORMATS) {
    const fallbackParsed = parseDateWithFormat(dateString, format);
    if (fallbackParsed.isValid()) {
      return fallbackParsed.toISOString();
    }
  }
  
  return undefined;
};

const extractFiltersFromParams = (
  params: Partial<TransactionHistoryRequest> = {}
): TransactionFilters => {
  return {
    dateFrom: params.dateFrom,
    dateTo: params.dateTo,
    amountFrom: params.amountFrom,
    amountTo: params.amountTo,
    cardProduct: params.cardProduct,
    beneficiaryId: params.targetBenificiaryId,
    transactionCategory: params.transactionCategory,
  };
};

export const useFilterManager = (
  navigationParams: TransactionsListParams,
  beneficiaryGlobalWalletData?: Array<{id: string; name: string; identifier: string; avatar?: any}>,
  beneficiaryLocalData?: Array<{id: string; name: string; identifier: string; avatar?: any}>,
  beneficiaryInternationalData?: Array<{id: string; name: string; identifier: string; avatar?: any}>
) => {
  const {t} = useTranslation();

  const initialFilters = useMemo<TransactionFilters>(
    () => extractFiltersFromParams(navigationParams.params),
    [navigationParams.params]
  );

  const [filters, setFilters] = useState<TransactionFilters>(initialFilters);

  useEffect(() => {
    const newFilters = extractFiltersFromParams(navigationParams.params);

    setFilters((prevFilters) => {
      const hasChanged = JSON.stringify(newFilters) !== JSON.stringify(prevFilters);
      return hasChanged ? newFilters : prevFilters;
    });
  }, [navigationParams.params]);

  const convertToApiDateFormat = useCallback((dateString?: string): string | undefined => {
    if (!dateString) return undefined;
    
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
      return dateString;
    }
    
    const normalizedDate = dateString.replace(/\//g, '.');
    let parsed = parseDateWithFormat(normalizedDate, 'DD.MM.YYYY');
    
    if (parsed.isValid()) {
      return parsed.format('DD/MM/YYYY');
    }
    
    for (const format of DATE_FORMATS) {
      parsed = parseDateWithFormat(dateString, format);
      if (parsed.isValid()) {
        return parsed.format('DD/MM/YYYY');
      }
    }
    
    return undefined;
  }, []);

  const apiParams = useMemo<Partial<TransactionHistoryRequest>>(() => {
    const baseParams = {...navigationParams.params};
    
    // Explicitly handle beneficiaryId - use filter value if present, otherwise undefined (to override baseParams)
    const targetBenificiaryId = filters.beneficiaryId !== undefined && filters.beneficiaryId !== null && filters.beneficiaryId !== ''
      ? filters.beneficiaryId
      : undefined;
    
    console.log('[FilterManager] API Params - filters.beneficiaryId:', filters.beneficiaryId);
    console.log('[FilterManager] API Params - targetBenificiaryId:', targetBenificiaryId);
    console.log('[FilterManager] API Params - baseParams.targetBenificiaryId:', baseParams.targetBenificiaryId);
    
    return {
      ...baseParams,
      dateFrom: convertToApiDateFormat(filters.dateFrom) || baseParams.dateFrom,
      dateTo: convertToApiDateFormat(filters.dateTo) || baseParams.dateTo,
      amountFrom: filters.amountFrom,
      amountTo: filters.amountTo,
      cardProduct: filters.cardProduct,
      targetBenificiaryId: targetBenificiaryId,
      transactionCategory: filters.transactionCategory,
    };
  }, [filters, navigationParams.params, convertToApiDateFormat]);

  const currentFilterValues = useMemo<FilterValue[]>(() => {
    return convertFiltersToFilterValues(
      filters,
      t,
      beneficiaryGlobalWalletData,
      beneficiaryLocalData,
      beneficiaryInternationalData
    );
  }, [filters, t, beneficiaryGlobalWalletData, beneficiaryLocalData, beneficiaryInternationalData]);

  const applyFilters = useCallback((filterValues: FilterValue[], cardData?: any[]) => {
    const processedFilterValues = filterValues.map(filter => {
      if (filter.key === 'cardType' && cardData) {
        const value = filter.value as {selectedIds: string[]};
        const productCodes = value.selectedIds
          .map(id => cardData.find(c => c.id === id)?.cardProduct?.productCode)
          .filter(Boolean) as string[];
        
        const enumValues = productCodes
          .map(code => CARD_PRODUCT_CODE_TO_ENUM[code])
          .filter(Boolean);
        
        if (enumValues.length > 0) {
          return {
            ...filter,
            value: {selectedIds: enumValues},
          };
        }
      }
      return filter;
    });
    
    const newFilters = convertFilterValuesToFilters(processedFilterValues);
    setFilters(newFilters);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({} as TransactionFilters);
  }, []);

  const hasActiveFilters = useMemo(() => {
    return Object.values(filters).some(val => val !== undefined && val !== null && val !== '');
  }, [filters]);

  return {
    filters,
    apiParams,
    currentFilterValues,
    applyFilters,
    resetFilters,
    hasActiveFilters,
  };
};

function convertFiltersToFilterValues(
  filters: TransactionFilters,
  t: (key: string) => string,
  beneficiaryGlobalWalletData?: Array<{id: string; name: string; identifier: string; avatar?: any}>,
  beneficiaryLocalData?: Array<{id: string; name: string; identifier: string; avatar?: any}>,
  beneficiaryInternationalData?: Array<{id: string; name: string; identifier: string; avatar?: any}>
): FilterValue[] {
  const result: FilterValue[] = [];

  if (filters.dateFrom || filters.dateTo) {
    const fromDateISO = parseDateToISO(filters.dateFrom || '');
    const toDateISO = parseDateToISO(filters.dateTo || '');

    if (fromDateISO || toDateISO) {
      const displayValue = [
        fromDateISO && dateFormatter(fromDateISO, false),
        toDateISO && dateFormatter(toDateISO, false)
      ].filter(Boolean).join(' - ');

      result.push({
        key: 'date',
        value: {fromDate: fromDateISO, toDate: toDateISO},
        displayValue: displayValue || undefined,
      });
    }
  }

  if (filters.amountFrom !== undefined || filters.amountTo !== undefined) {
    const hasFrom = filters.amountFrom !== undefined;
    const hasTo = filters.amountTo !== undefined;
    
    const displayValue = hasFrom && hasTo
      ? `${filters.amountFrom} SAR - ${filters.amountTo} SAR`
      : hasFrom
      ? `${filters.amountFrom} SAR - ${MAX_PRICE_RANGE} SAR`
      : `Up to ${filters.amountTo} SAR`;

    result.push({
      key: 'amount',
      value: {min: filters.amountFrom, max: filters.amountTo},
      displayValue,
    });
  }

  if (filters.cardProduct) {
    const cardProducts = filters.cardProduct.split('|').filter(Boolean);
    if (cardProducts.length > 0) {
      const names = cardProducts.map(p => CARD_ENUM_TO_NAME[p] || p);
      const displayValue = cardProducts.length === 1 ? names[0] : names.join(', ');

      result.push({
        key: 'cardType',
        value: {selectedIds: cardProducts},
        displayValue,
      });
    }
  }

  if (filters.transactionCategory) {
    const categories = filters.transactionCategory.split('|').filter(Boolean);
    if (categories.length > 0) {
      const category = TRANSACTION_CATEGORIES.find((cat: any) => cat.value === categories[0]);
      const displayValue = categories.length === 1
        ? (category?.label ? t(category.label) : categories[0])
        : `${categories.length} Types`;

      result.push({
        key: 'transactionType',
        value: {selectedIds: categories},
        displayValue,
      });
    }
  }

  // Handle beneficiary filter - use stored filter type if available
  if (filters.beneficiaryId) {
    // Try to find the beneficiary in all data sources for display name
    const allBeneficiaries = [
      ...(beneficiaryGlobalWalletData || []),
      ...(beneficiaryLocalData || []),
      ...(beneficiaryInternationalData || [])
    ];
    
    const beneficiary = allBeneficiaries.find(b => b.id === filters.beneficiaryId);
    const displayValue = beneficiary?.name || 'Beneficiary';
    
    // Use stored filter type if available, otherwise try to determine from data
    let filterKey = filters.beneficiaryFilterType || 'beneficiaryLocal';
    if (!filters.beneficiaryFilterType) {
      if (beneficiaryLocalData?.some(b => b.id === filters.beneficiaryId)) {
        filterKey = 'beneficiaryLocal';
      } else if (beneficiaryInternationalData?.some(b => b.id === filters.beneficiaryId)) {
        filterKey = 'beneficiaryInternational';
      } else if (beneficiaryGlobalWalletData?.some(b => b.id === filters.beneficiaryId)) {
        filterKey = 'beneficiaryWalletInternational';
      }
    }
    
    result.push({
      key: filterKey,
      value: {selectedIds: [filters.beneficiaryId]},
      displayValue,
    });
  }

  return result;
}

function convertFilterValuesToFilters(filterValues: FilterValue[]): TransactionFilters {
  const filters: Partial<TransactionFilters> = {};
  
  // Track if beneficiary filter is present in the filterValues
  let hasBeneficiaryFilter = false;

  filterValues.forEach(filter => {
    const value = filter.value as any;
    
    switch (filter.key) {
      case 'date':
        if (value.fromDate) filters.dateFrom = moment(value.fromDate).locale('en').format('DD/MM/YYYY');
        if (value.toDate) filters.dateTo = moment(value.toDate).locale('en').format('DD/MM/YYYY');
        break;
        
      case 'amount':
        filters.amountFrom = value.min;
        filters.amountTo = value.max;
        break;
        
      case 'transactionType':
        if (value.selectedIds?.length > 0) {
          filters.transactionCategory = value.selectedIds.join('|');
        }
        break;
        
      case 'cardType':
        if (value.selectedIds?.length > 0) {
          filters.cardProduct = value.selectedIds.join('|');
        }
        break;
        
      case 'beneficiary':
      case 'beneficiaryLocal':
      case 'beneficiaryInternational':
      case 'beneficiaryWalletInternational':
        hasBeneficiaryFilter = true;
        if (value?.selectedIds?.length > 0) {
          filters.beneficiaryId = value.selectedIds[0];
          filters.beneficiaryFilterType = filter.key;
          console.log('[FilterManager] Setting beneficiaryId from filter:', value.selectedIds[0], 'type:', filter.key);
        } else {
          // Explicitly clear beneficiaryId when filter is removed
          filters.beneficiaryId = undefined;
          filters.beneficiaryFilterType = undefined;
          console.log('[FilterManager] Clearing beneficiaryId');
        }
        break;
    }
  });
  
  // If no beneficiary filter is present, explicitly clear it
  if (!hasBeneficiaryFilter) {
    filters.beneficiaryId = undefined;
    filters.beneficiaryFilterType = undefined;
  }

  return filters as TransactionFilters;
}
