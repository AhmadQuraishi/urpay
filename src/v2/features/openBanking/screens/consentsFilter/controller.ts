import {useCallback, useMemo, useRef, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import type {IFlexablePickerOnClick} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/interface';
import {OpenBankingRouteNames} from '../../routes/list';
import {
  DEFAULT_CONSENTS_FILTERS,
  OPEN_BANKING_FILTER_STATUS_OPTIONS,
} from '../../utils/constants';
import type {ConsentsFilters} from '../../types';

type ConsentsFilterRouteParams = {
  currentFilters?: ConsentsFilters;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const routeParams = (route?.params ?? {}) as ConsentsFilterRouteParams;

  const initialFiltersRef = useRef<ConsentsFilters>(
    routeParams.currentFilters ?? DEFAULT_CONSENTS_FILTERS
  );

  const [fromDate, setFromDate] = useState<string | undefined>(
    initialFiltersRef.current.fromDate
  );
  const [toDate, setToDate] = useState<string | undefined>(
    initialFiltersRef.current.toDate
  );
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(
    initialFiltersRef.current.status
  );
  const [selectedProvider, setSelectedProvider] = useState<
    string | undefined
  >(initialFiltersRef.current.provider);
  // Cancel clears every field back to empty regardless of what was applied
  // coming in - isDirty alone wouldn't flip to true if that happened to
  // already be the empty state, so this flag force-enables Apply on cancel.
  const [justCleared, setJustCleared] = useState(false);

  const fromDateValue = useMemo(
    () => (fromDate ? new Date(fromDate) : undefined),
    [fromDate]
  );
  const toDateValue = useMemo(
    () => (toDate ? new Date(toDate) : undefined),
    [toDate]
  );

  const handleFromChange: IFlexablePickerOnClick = useCallback(
    ({startDate}) => {
      if (!startDate) {
        setFromDate(undefined);
        return;
      }
      setFromDate(startDate.toISOString());
      setToDate((prevToDate) => {
        if (prevToDate && new Date(prevToDate) < startDate) {
          return undefined;
        }
        return prevToDate;
      });
    },
    []
  );

  const handleToChange: IFlexablePickerOnClick = useCallback(({startDate}) => {
    if (!startDate) {
      setToDate(undefined);
      return;
    }
    setToDate(startDate.toISOString());
  }, []);

  const handleStatusToggle = useCallback((id: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(id) ? prev.filter((statusId) => statusId !== id) : [...prev, id]
    );
  }, []);

  const statusCheckboxData = useMemo(
    () =>
      OPEN_BANKING_FILTER_STATUS_OPTIONS.map((option) => ({
        id: option.id,
        label: option.label,
        checked: selectedStatuses.includes(option.id),
        onChange: () => handleStatusToggle(option.id),
      })),
    [selectedStatuses, handleStatusToggle]
  );

  const handleProviderSearchChange = useCallback((text: string) => {
    setSelectedProvider(text || undefined);
  }, []);

  const handleProviderSearchClear = useCallback(() => {
    setSelectedProvider(undefined);
  }, []);

  const handleCancelFilters = useCallback(() => {
    setFromDate(undefined);
    setToDate(undefined);
    setSelectedStatuses([]);
    setSelectedProvider(undefined);
    setJustCleared(true);
  }, []);

  const isDirty = useMemo(() => {
    const initial = initialFiltersRef.current;
    const statusChanged =
      selectedStatuses.length !== initial.status.length ||
      [...selectedStatuses].sort().join(',') !==
        [...initial.status].sort().join(',');

    return (
      statusChanged ||
      fromDate !== initial.fromDate ||
      toDate !== initial.toDate ||
      selectedProvider !== initial.provider
    );
  }, [selectedStatuses, fromDate, toDate, selectedProvider]);

  const handleClose = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleApply = useCallback(() => {
    const appliedFilters: ConsentsFilters = {
      status: selectedStatuses,
      fromDate,
      toDate,
      provider: selectedProvider,
    };
    // Plain navigate(name, params) no longer pops to an existing screen by
    // default (React Navigation v7) - without `pop: true` it pushes a BRAND
    // NEW ConnectedServices instance on top of this one instead of returning
    // to it, growing the stack (which is also what was making the header's
    // nested-route Cancel button appear).
    navigation.navigate({
      name: OpenBankingRouteNames.CONNECTED_SERVICES,
      params: {appliedFilters},
      merge: true,
      pop: true,
    });
  }, [navigation, selectedStatuses, fromDate, toDate, selectedProvider]);

  return {
    fromDateValue,
    toDateValue,
    statusCheckboxData,
    selectedProvider,
    showProviderClear: !!selectedProvider,
    handleFromChange,
    handleToChange,
    handleProviderSearchChange,
    handleProviderSearchClear,
    handleCancelFilters,
    isApplyDisabled: !isDirty && !justCleared,
    handleClose,
    handleApply,
  };
};
