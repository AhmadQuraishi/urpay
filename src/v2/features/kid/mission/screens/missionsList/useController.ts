import {useCallback, useMemo, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import API from 'src/api';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useFamilyMissionTypes} from 'src/hooks/useFamilyMissionTypes';
import type {
  FamilyMission,
  GetFamilyMissionsResType,
} from 'src/api/family.types';
import type {APIResponseType} from 'urpay/types';
import type {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import type {IChoiceBarProps} from 'src/v2/components/organisms/choiceBar';

const LIMIT = 10;

export type MissionFilter = 'ACTIVE' | 'CLOSED';

const useMissionsController = () => {
  const navigation = useNavigation();
  const consumerId = useSelector(getUserConsumerId);
  const {familyMissionTypes, missionTypesLoading} = useFamilyMissionTypes();

  const [activeMissionsCount, setActiveMissionsCount] = useState(0);
  const [completedMissionsCount, setCompletedMissionsCount] = useState(0);
  const [refreshCounter, setRefreshCounter] = useState(0);

  const hasPrefetchedCountsRef = useRef(false);

  const listVersion = `${refreshCounter}`;

  const syncCount = useCallback(
    (statusCategory: MissionFilter, total: number) => {
      if (statusCategory === 'ACTIVE') {
        setActiveMissionsCount(total);
        return;
      }
      setCompletedMissionsCount(total);
    },
    [],
  );

  const fetchCountByFilter = useCallback(
    async (statusCategory: MissionFilter): Promise<number> => {
      const response = (await API.API_Calls.Family.getFamilyMissions({
        familyMemberConsumerId: consumerId,
        limit: 1,
        offset: 0,
        missionStatusCategory: statusCategory,
      })) as GetFamilyMissionsResType & APIResponseType;

      if (response.withError) {
        return 0;
      }
      return response.body?.totalMissionsCount ?? 0;
    },
    [consumerId],
  );

  const fetchData = useCallback(
    async (
      request: ListViewRequest,
    ): Promise<ListViewResponse<FamilyMission>> => {
      const offset = request.pagination?.offset ?? 0;

      const statusCategory = (request.filter ?? 'ACTIVE') as MissionFilter;
      const otherStatusCategory: MissionFilter =
        statusCategory === 'ACTIVE' ? 'CLOSED' : 'ACTIVE';

      const data = {
        familyMemberConsumerId: consumerId,
        limit: LIMIT,
        offset,
        missionStatusCategory: statusCategory,
      };

      const shouldPrefetchOtherCount =
        offset === 0 && !hasPrefetchedCountsRef.current;

      const [listResult, otherCountResult] = await Promise.allSettled([
        API.API_Calls.Family.getFamilyMissions(data) as Promise<
          GetFamilyMissionsResType & APIResponseType
        >,
        shouldPrefetchOtherCount
          ? fetchCountByFilter(otherStatusCategory)
          : Promise.resolve<number | null>(null),
      ]);

      if (
        otherCountResult.status === 'fulfilled' &&
        otherCountResult.value !== null
      ) {
        syncCount(otherStatusCategory, otherCountResult.value);
        hasPrefetchedCountsRef.current = true;
      }

      if (listResult.status === 'rejected') {
        return {data: [], pagination: null};
      }

      const response = listResult.value;

      if (response.withError) {
        return {data: [], pagination: null};
      }

      const missions = [...(response.body?.familyMissions ?? [])].sort(
        (a, b) =>
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
      );
      const total = response.body?.totalMissionsCount ?? 0;

      syncCount(statusCategory, total);

      const hasMore = offset + LIMIT < total;
      return {
        data: missions,
        pagination: hasMore ? {offset: offset + LIMIT} : null,
      };
    },
    [consumerId, fetchCountByFilter, syncCount],
  );

  const onMissionPress = useCallback(
    (mission: FamilyMission) => {
      (navigation as any).navigate(
        PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DETAILS,
        {
          id: mission.missionId,
          onRefresh: () =>
            setRefreshCounter((prev) => prev + 1),
        },
      );
    },
    [navigation],
  );

  const filterProps: IChoiceBarProps<MissionFilter> = useMemo(
    () => ({
      chipsList: [
        {
          label: {key: 'Active.Tab'},
          payload: 'ACTIVE' as MissionFilter,
          count: activeMissionsCount,
        },
        {
          label: {key: 'Completed.Tab'},
          payload: 'CLOSED' as MissionFilter,
          count: completedMissionsCount,
        },
      ],
    }),
    [activeMissionsCount, completedMissionsCount],
  );

  return {
    fetchData,
    filterProps,
    onMissionPress,
    familyMissionTypes,
    
    listVersion,
  };
};

export default useMissionsController;
