import {
  GetFamilyMissionsReqType,
  GetFamilyMissionsResType,
} from 'src/api/family.types';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import { getFamilyMission as getMission } from '../../../api';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CategoryItem } from '../../../api/types';
import { useFamilyMember } from '../../../routes/context/familyMemberContext';
import { useNavigation, useFocusEffect } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { ADD_MISION, MISSION_ICONS } from '../../../routes/context/familyConstants';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { getFamilyMission as getMissionIcons } from 'src/database/firestore/managers/Configuration';
import languageUtil from 'urpay/utils/languageUtil';
import _ from 'lodash';
import { useSelector } from 'react-redux';
import { getFamilyMembers } from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';

type FilterType = 'ACTIVE' | 'CLOSED';

const useController = () => {
  const {
    data: { selectedAccount, missionIcons },
    dispatch,
  } = useFamilyMember();

  const modalRef = useRef<any>(null);
  const navigation = useNavigation<any>();
  const selectedAccountRef = useRef(selectedAccount);
  selectedAccountRef.current = selectedAccount;
  const familyMembers = useSelector(getFamilyMembers);

  useEffect(() => {
    if (!missionIcons) {
      getMissionIcons().then((res) => {
        if (res) {
          dispatch({ type: MISSION_ICONS, payload: res });
        }
      });
    }
  }, []);

  // Filter & version state
  const activeFilterRef = useRef<FilterType>('ACTIVE');
  const hasPrefetchedCountsRef = useRef(false);
  const [version, setVersion] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const isFirstFocus = useRef(true);

  const syncCount = useCallback((type: FilterType, total: number) => {
    return;
    if (type === 'ACTIVE') {
      setActiveCount(total);
      return;
    }
    setCompletedCount(total);
  }, []);

  const fetchCountByFilter = useCallback(
    async (type: FilterType): Promise<number> => {
      const consumerId = selectedAccountRef.current?.consumerId;
      const response = await getMission({
        familyMemberConsumerId: consumerId,
        limit: 1,
        offset: 0,
        missionStatusCategory: type,
      } as GetFamilyMissionsReqType);
      return response?.body?.totalMissionsCount || 0;
    },
    [],
  );

  // refetch the list (via ScreenWithListView's `version` prop) and both tab
  // counts whenever this screen regains focus — e.g. returning here after
  // adding/deleting a mission
  useFocusEffect(
    useCallback(() => {
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
        return;
      }
      hasPrefetchedCountsRef.current = false;
      setVersion((v) => v + 1);
      // fetchCountByFilter('ACTIVE').then((total) => syncCount('ACTIVE', total));
      // fetchCountByFilter('CLOSED').then((total) => syncCount('CLOSED', total));
    }, [fetchCountByFilter, syncCount])
  );

  const chipsList = useMemo(
    () => [
      {
        label: { key: 'Active.Tab' },
        payload: { type: 'ACTIVE' as FilterType },
        // count: activeCount,
      },
      {
        label: { key: 'Completed.Tab' },
        payload: { type: 'CLOSED' as FilterType },
        // count: completedCount,
      },
    ],
    [activeCount, completedCount],
  );

  const onFilterChange = useCallback((payload: { type: FilterType }) => {
    activeFilterRef.current = payload.type;
    setVersion(v => v + 1);
  }, []);

  const fetchData = useCallback(
    async (
      request: ListViewRequest,
    ): Promise<
      ListViewResponse<GetFamilyMissionsResType['familyMissions'][number]>
    > => {
      const consumerId = selectedAccountRef.current?.consumerId;
      const currentFilter = activeFilterRef.current;
      const otherFilter: FilterType =
        currentFilter === 'ACTIVE' ? 'CLOSED' : 'ACTIVE';
      const offset = request?.pagination?.offset || 0;
      syncCount(otherFilter, 0);
      const data = {
        familyMemberConsumerId: consumerId,
        limit: request?.pagination?.limit || 20,
        offset,
        missionStatusCategory: currentFilter,
      } as GetFamilyMissionsReqType;

      const shouldPrefetchOtherCount =
        offset === 0 && !hasPrefetchedCountsRef.current;

      const [listResult, otherCountResult] = await Promise.allSettled([
        getMission(data),
        shouldPrefetchOtherCount
          ? fetchCountByFilter(otherFilter)
          : Promise.resolve<number | null>(null),
      ]);

      if (
        otherCountResult.status === 'fulfilled' &&
        otherCountResult.value !== null
      ) {
        syncCount(otherFilter, otherCountResult.value);
        hasPrefetchedCountsRef.current = true;
      }

      if (listResult.status === 'rejected') {
        throw listResult.reason;
      }

      const response = listResult.value;
      const total = response?.body?.totalMissionsCount || 0;
      syncCount(currentFilter, total);

      return {
        data: [...(response?.body?.familyMissions || [])].sort(
          (a, b) =>
            new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
        ),
        pagination: {
          total,
          limit: data.limit,
          offset: data.offset,
        },
      };
    },
    [fetchCountByFilter, syncCount],
  );



  const getKidName = useCallback((mission: any): string | undefined => {
    const assignedMemberId = mission?.familyMemberConsumerId;

    if (!assignedMemberId) return undefined;

    const members: any[] = familyMembers || [];
    const currentKid = _.find(members, ['consumerId', assignedMemberId]);

    if (!currentKid) return undefined;

    const name = languageUtil.translate({
      ar: `${currentKid?.nameAr?.firstName || ''} ${currentKid?.nameAr?.familyName || ''}`,
      en: `${currentKid?.nameEn?.firstName || ''} ${currentKid?.nameEn?.familyName || ''}`,
    });
    return name;
  }, []);


  const getImage = useCallback(
    (missionTypeCategory: string, missionIconId: string): string => {
      const icons: CategoryItem[] = missionIcons?.['missions'];

      if (!icons) return '';
      const theme = icons
        ?.find((item) => {
          return item.key.toUpperCase() === missionTypeCategory;
        })
        ?.themes?.find((t) => t.id.toString() === missionIconId);

      return theme?.url || '';
    },
    [missionIcons],
  );

  const addMission = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const onMissionPress = useCallback(
    (item: GetFamilyMissionsResType['familyMissions'][number]) => {
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MISSION_DETAILS, {
        missionId: item.missionId,
        missionItem: {
          title: item.missionName,
          image: getImage(item.missionType, item.missionIconId),
          rewardAmount: item.rewardAmount,
          startDate: item.startDate,
          endDate: item.endDate,
        },
      });
    },
    [navigation, getImage],
  );

  const onMissionSelect = useCallback((id: string, item: CategoryItem) => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION);
    // start a fresh create — clear any leftover fields from an abandoned
    // create or edit (missionId especially, or this would try to update
    // that old mission instead of creating a new one)
    dispatch({
      type: ADD_MISION,
      payload: {
        missionId: undefined,
        selectedMissionType: item,
        memebers: undefined,
        missionName: undefined,
        missonDescription: undefined,
        savingAmount: undefined,
        rewardAmount: undefined,
        startDate: undefined,
        endDate: undefined,
      },
    });
    modalRef?.current?.close();
  }, []);

  const missionsTypesList = useMemo(() => {
    const icons: CategoryItem[] = missionIcons?.['missions'] ?? [];
    return icons
      .filter(({ enabled }) => enabled)
      .map((item) => ({
        id: item.key,
        item: item,
        title: { key: item.label },
        avatar: {
          svgXml: item.icon,
          size: 'small',
          backgroundColor: item.color,
        },
        onPress: onMissionSelect,
      } as ICellViewProps));
  }, [missionIcons, onMissionSelect]);

  return {
    fetchData,
    getImage,
    addMission,
    onMissionPress,
    modalRef,
    missionsTypesList,
    onMissionSelect,
    chipsList,
    onFilterChange,
    getKidName,
    version,
  };
};

export default useController;
