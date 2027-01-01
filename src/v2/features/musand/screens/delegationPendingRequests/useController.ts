import {useCallback, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {useNavigation, useFocusEffect} from '@react-navigation/core';
import API from 'src/api';
import languageUtil from 'urpay/utils/languageUtil';
import {getUserConsumerId} from 'src/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  MUSAND_DELEGATION_MODE,
  MUSAND_DELEGATED_LABORER_STATUS,
} from '../../constants';
import type {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import type {PendingRequestCardRow, PendingRequestParticipant} from './types';

const PAGE_SIZE = 10;

const CHIPS = [
  {label: {key: 'ToMe.Tab'}, payload: MUSAND_DELEGATION_MODE.TO_ME},
  {label: {key: 'FromMe.Tab'}, payload: MUSAND_DELEGATION_MODE.FROM_ME},
];

const useController = () => {
  const navigation = useNavigation<any>();
  const consumerId = useSelector(getUserConsumerId);
  const consumerIdStr = consumerId ? String(consumerId) : '';

  const [activeMode, setActiveMode] = useState<string>(
    MUSAND_DELEGATION_MODE.TO_ME
  );
  const [version, setVersion] = useState('');

  useFocusEffect(
    useCallback(() => {
      setVersion(new Date().toISOString());
    }, [])
  );

  const onTabChange = useCallback((payload: string) => {
    setActiveMode(payload);
  }, []);

  const filterProps = useMemo(
    () => ({
      chipsList: CHIPS,
      onPress: onTabChange,
      variant: 'segment' as const,
      isFullWidth: true,
    }),
    [onTabChange]
  );

  const requestDetails = useCallback(
    (envelope: Record<string, any>): Record<string, any> =>
      (envelope.delegationRequestDetails ?? envelope) as Record<string, any>,
    []
  );

  const consumerFullName = useCallback(
    (consumer?: Record<string, any>): string =>
      languageUtil.GetVariableTranslation({
        en: consumer?.consumerNameEn?.fullName,
        ar: consumer?.consumerNameAr?.fullName,
      }),
    []
  );

  const participantsFromLaborers = useCallback(
    (laborers: Record<string, any>[]): PendingRequestParticipant[] => {
      return laborers
        .map((l) => {
          const poi = l.laborerPoi ?? l.poi;
          const idFromPoi = poi?.poiNumber;
          const id =
            l.laborID ?? l.id ?? l.laborId ?? idFromPoi ?? l.laborerConsumerId;
          if (!id) return null;
          return {
            id,
            name: l.laborName ?? l.laborerName ?? '',
            image: l.image,
            urpayUserFlag: Boolean(l.isUrpayUser ?? l.urpayUserFlag),
            occupationName: l.occupationName ?? l.occupationType,
            occupationNameEn: l.occupationNameEn ?? l.occupationType,
            payrollAmt: Number(l.payrollAmt ?? l.monthlySalaryAmount ?? 0),
          } as PendingRequestParticipant;
        })
        .filter(
          (r): r is PendingRequestParticipant => r !== null
        ) as PendingRequestParticipant[];
    },
    []
  );

  const mapToMeCard = useCallback(
    (envelope: Record<string, any>): PendingRequestCardRow | null => {
      const details = requestDetails(envelope);
      const id = details.id ?? envelope.id;
      if (!id) return null;
      const created = (details.createdConsumer ?? {}) as Record<string, any>;
      const name = consumerFullName(created).trim() || created.id || '—';
      const laborers = (envelope.delegatedLaborers ?? []) as Record<
        string,
        any
      >[];
      return {
        id,
        fromName: name,
        fromImage: created.image,
        phone: created.mobile ?? '',
        delegatedOn: details.delegatedOn ?? '',
        totalSalariesAmount: Number(envelope.totalAmount ?? 0),
        participants: participantsFromLaborers(laborers),
      };
    },
    [requestDetails, consumerFullName, participantsFromLaborers]
  );

  const mapFromMeCard = useCallback(
    (envelope: Record<string, any>): PendingRequestCardRow | null => {
      const details = requestDetails(envelope);
      const id = details.id ?? envelope.id;
      if (!id) return null;
      const delegated = (details.delegatedConsumer ?? {}) as Record<
        string,
        any
      >;
      const name =
        consumerFullName(delegated).trim() ||
        details.description ||
        details.delegatedConsumerId ||
        '—';
      const laborers = (envelope.delegatedLaborers ?? []) as Record<
        string,
        any
      >[];
      return {
        id,
        fromName: name,
        fromImage: delegated.image,
        phone: delegated.mobile ?? '',
        delegatedOn: details.delegatedOn ?? '',
        totalSalariesAmount: Number(envelope.totalAmount ?? 0),
        participants: participantsFromLaborers(laborers),
      };
    },
    [requestDetails, consumerFullName, participantsFromLaborers]
  );

  const fetchData = useCallback(
    async (
      request: ListViewRequest
    ): Promise<ListViewResponse<PendingRequestCardRow>> => {
      if (!consumerIdStr) return {data: [], pagination: {total: 0}};
      const mode = (request.filter as string) ?? MUSAND_DELEGATION_MODE.TO_ME;
      const offset: number = request.pagination?.offset ?? 0;
      const isFromMe = mode === MUSAND_DELEGATION_MODE.FROM_ME;
      try {
        const res = await (
          API.API_Calls.Musand as any
        ).getMusanedDelegatedRequestList({
          [isFromMe ? 'createdConsumerId' : 'delegatedConsumerId']:
            consumerIdStr,
          limit: PAGE_SIZE,
          offset,
          status: MUSAND_DELEGATED_LABORER_STATUS.PENDING,
        });
        if (res?.withError) return {data: [], pagination: {total: 0}};
        const list: Record<string, any>[] = res?.delegationRequests ?? [];
        const data = list
          .map(isFromMe ? mapFromMeCard : mapToMeCard)
          .filter((r): r is PendingRequestCardRow => r !== null);
        const nextOffset = offset + data.length;
        const hasMore = list.length >= PAGE_SIZE;
        return {
          data,
          pagination: {
            total: hasMore ? nextOffset + 1 : nextOffset,
            offset: nextOffset,
          },
        };
      } catch {
        return {data: [], pagination: {total: 0}};
      }
    },
    [consumerIdStr, mapToMeCard, mapFromMeCard]
  );

  const onCardPress = useCallback(
    (item: PendingRequestCardRow) => {
      navigation.navigate(PrivateRoutes.MUSAND.DELEGATION_DETAILS, {
        mode: activeMode,
        delegationRequestId: item.id,
        showPendingRequestActions: activeMode === MUSAND_DELEGATION_MODE.TO_ME,
      });
    },
    [navigation, activeMode]
  );

  return {
    fetchData,
    filterProps,
    activeMode,
    version,
    onCardPress,
  };
};

export default useController;
