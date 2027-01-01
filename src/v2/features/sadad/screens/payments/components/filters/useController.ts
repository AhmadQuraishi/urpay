import {
  Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';

import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { CardDetailsRef } from 'src/v2/components/organisms/cardDetails';
import SadadUtils, { ORDER_BY, SORT_BY } from 'src/v2/features/sadad/util';

import { useTheme } from 'src/Theme/useTheme';
import { FiltersRef } from './index';
import { usePaymentsContext } from 'src/v2/features/sadad/screens/payments/context';
import { xorWith } from 'lodash';

const SORT = {
  DATE_ASC: 'date-asc',
  COST_ASC: 'cost-asc',
  COST_DESC: 'cost-desc',
};

const sortConfig = {
  [SORT.DATE_ASC]: {
    sortBy: SORT_BY.DUE_DATE,
    orderBy: ORDER_BY.ASC,
  },
  [SORT.COST_ASC]: {
    sortBy: SORT_BY.COST,
    orderBy: ORDER_BY.ASC,
  },
  [SORT.COST_DESC]: {
    sortBy: SORT_BY.COST,
    orderBy: ORDER_BY.DESC,
  },
};

export const useFiltersController = (ref: Ref<FiltersRef>) => {
  const [services, setServices] = useState<ICellViewProps[]>([]);
  const [sort, setSort] = useState<string>('');
  const [filters, setFilters] = useState<string[]>([]);

  const modalRef = useRef<BottomSheetRef>(null);
  const detailsRef = useRef<CardDetailsRef>(null);

  const context = usePaymentsContext();

  const { AppStylesV2 } = useTheme();

  const activeSortKey = useMemo(() => {
    return (
      Object.keys(sortConfig).find(
        (k) =>
          sortConfig[k].sortBy === context.sort?.sortBy &&
          sortConfig[k].orderBy === context.sort.orderBy
      ) || ''
    );
  }, [context]);

  const isBottomActive = useMemo(() => {
    if (
      activeSortKey === sort &&
      xorWith(context.filters, filters).length === 0
    ) {
      return false;
    }
    return true;
  }, [activeSortKey, sort, context.filters, filters]);

  useImperativeHandle(ref, () => ({
    open: () => {
      modalRef.current?.open();
      setFilters(context.filters);
      setSort(activeSortKey || '');
    },
    close: () => modalRef.current?.close(),
  }));

  const onReset = useCallback(() => {
    detailsRef.current?.clearSelection();
    setSort('');
  }, []);

  const onApply = useCallback(() => {
    const sorting = sortConfig[sort];
    context.onApplyFilters(sorting, filters);
  }, [context, filters, sort]);

  const onClose = useCallback( ()=>{
    modalRef.current?.close();
  }, [])

  const sortOptions = useMemo(
    () => [
      {
        label: { key: 'neoC&P.FilterBy.Label1' },
        value: SORT.DATE_ASC,
      },
      {
        label: { key: 'neoC&P.FilterBy.Label3' },
        value: SORT.COST_ASC,
      },
      {
        label: { key: 'neoC&P.FilterBy.Label2' },
        value: SORT.COST_DESC,
      },
    ],
    []
  );

  const getFilters = async () => {
    await SadadUtils.GetProviders();
    setServices(SadadUtils.GroupBillersByService(AppStylesV2));
  };

  useEffect(() => {
    getFilters();
  }, []);

  return {
    sort,
    filters,
    services,
    sortOptions,
    modalRef,
    detailsRef,
    isBottomActive,
    setSort,
    setFilters,
    onReset,
    onApply,
    onClose,
  };
};
