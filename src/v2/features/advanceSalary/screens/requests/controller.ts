import API from 'src/api';
import type { AdvanceSalaryGetApplicationResType } from '../../api/types';
import type { ISectionListRequest } from 'src/v2/components/organisms/screenSectionList/types';
import { useCallback, useState } from 'react';
import {
  COMPLETED_SET,
  NOT_COMPLETED_SET,
} from 'src/v2/features/advanceSalary/utils/constants';

export const useController = () => {
  const [versionKey, setVersionKey] = useState<number>(0);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [pendingCount, setPendingCount] = useState<number>(0);

  const onRefreshList = useCallback(() => setVersionKey((v) => v + 1), []);

  const getList = async (request?: ISectionListRequest) => {
    const limit = request?.pagination?.limit ?? 20;
    const offset = request?.pagination?.offset ?? 0;
    try {
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryGetApplications(
          {
            limit,
            offset,
          },
          false
        );

      if (response.withError) {
        throw response;
      }

      const body = response.body as
        | AdvanceSalaryGetApplicationResType
        | undefined;
      const apps = body?.applications ?? [];
      const total = body?.count ?? apps.length;
      const nextOffset = offset + apps.length;

      return {
        data: apps,
        pagination: {
          limit,
          offset: nextOffset,
          total,
          isCompleted: apps.length === 0 || nextOffset >= total,
        },
      };
    } catch (e) {
      return {
        data: [],
        pagination: { limit, offset, total: 0 },
      };
    }
  };

  const fetchData = useCallback(
    async (request?: any) => {
      const response = await getList(request);
      const data = response.data ?? [];
      const completed = data.filter((d) =>
        COMPLETED_SET.has(d.applicationStatus || '')
      );
      const pending = data.filter((d) =>
        NOT_COMPLETED_SET.has(d.applicationStatus || '')
      );
      setPendingCount(pending.length);
      return {
        data: selectedIndex === 0 ? pending : completed,
        pagination: response.pagination,
      };
    },
    [selectedIndex]
  );

  return {
    pendingCount,
    selectedIndex,
    setSelectedIndex,
    versionKey,
    fetchData,
    onRefreshList,
  };
};

export default useController;
