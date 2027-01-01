import {useCallback, useContext, useMemo, useState} from 'react';
import API from 'src/api';
import {
  ISectionListRequest,
  ISectionListResponse,
  Section,
} from 'src/v2/components/organisms/screenSectionList';
import {CreateDelegationFlowContext} from '../../index';
import {DelegationEmployee} from '../../types';
import {CreateDelegationScreens} from '../../../../constants';

const useController = () => {
  const ctx = useContext(CreateDelegationFlowContext);

  const [allEmployees, setAllEmployees] = useState<DelegationEmployee[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const fetchData = useCallback(
    async (
      _request?: ISectionListRequest,
    ): Promise<ISectionListResponse<DelegationEmployee>> => {
      const res: any = await API.API_Calls.Musand.getMusanedLaborersInformation({
        search: _request?.search,
      });

      if (res?.withError) {
        throw new Error(res.errorCode);
      }

      const items: DelegationEmployee[] = (res.laborInfoList ?? [])
        .filter((e: any) => e?.urpayUserFlag)
        .map((e: any) => ({
          id: e.laborID,
          laborName: e.laborName,
          payrollAmt: e.payrollAmt,
          occupationNameEn: e.occupationNameEn,
          image: e.image,
          urpayUserFlag: e.urpayUserFlag,
          mobile: e.mobile,
        }));

      setAllEmployees(items);

      return {
        data: items as any,
        pagination: {offset: 0, limit: items.length, total: items.length},
      };
    },
    [],
  );

  const groupingFunction = useCallback(
    (data: DelegationEmployee[]): Section<DelegationEmployee>[] => {
      if (!data || data.length === 0) {
        return [];
      }
      return [{data, index: 0}];
    },
    [],
  );

  const toggleEmployee = useCallback((item: DelegationEmployee) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(item.id)) {
        next.delete(item.id);
      } else {
        next.add(item.id);
      }
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds(prev => {
      if (prev.size === allEmployees.length) {
        return new Set();
      }
      return new Set(allEmployees.map(e => e.id));
    });
  }, [allEmployees]);

  const isSelected = useCallback(
    (id: string) => selectedIds.has(id),
    [selectedIds],
  );

  const isAllSelected = useMemo(
    () => allEmployees.length > 0 && selectedIds.size === allEmployees.length,
    [allEmployees, selectedIds],
  );

  const onNext = useCallback(() => {
    if (!selectedIds.size) {
      return;
    }
    const selected = allEmployees.filter(e => selectedIds.has(e.id));
    ctx?.states?.setSelectedEmployees(selected);
    ctx?.goToScreen(CreateDelegationScreens.SELECT_CONTACT);
  }, [ctx, selectedIds, allEmployees]);

  return {
    fetchData,
    groupingFunction,
    allEmployees,
    isSelected,
    isAllSelected,
    toggleEmployee,
    toggleSelectAll,
    onNext,
    nextDisabled: selectedIds.size === 0,
    selectedCount: selectedIds.size,
  };
};

export default useController;
