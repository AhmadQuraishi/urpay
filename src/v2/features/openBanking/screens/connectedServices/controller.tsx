import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/core';
import API from 'src/api';
import { SetIsTabsShowing, SetToast } from 'src/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import ConnectionCard from '../../components/connectionCard';
import {
  CONSENTS_RECORDS_PER_PAGE,
  DEFAULT_CONSENTS_FILTERS,
  EMPTY_CONNECTED_SERVICES_FILTERED_PROPS,
  EMPTY_CONNECTED_SERVICES_PROPS,
  OPEN_BANKING_DASHBOARD_STATUS,
  OPEN_BANKING_DASHBOARD_STATUS_API,
  OPEN_BANKING_HISTORY_STATUS,
} from '../../utils/constants';
import { getConsentsListPage } from '../../utils/helper';
import { OpenBankingRouteNames } from '../../routes/list';
import type { ConsentListItem, ConsentsFilters } from '../../types';

type ConnectedServicesRouteParams = {
  selectedTabIndex?: number;
  appliedFilters?: ConsentsFilters;
};

type TabCounts = {
  current?: number;
  history?: number;
};

export const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const routeParams = (route?.params ?? {}) as ConnectedServicesRouteParams;

  const [selectedTabIndex, setSelectedTabIndex] = useState<number>(
    typeof routeParams.selectedTabIndex === 'number'
      ? routeParams.selectedTabIndex
      : 0
  );
  const [showConnectionPopup, setShowConnectionPopup] = useState(false);
  const [tabCounts, setTabCounts] = useState<TabCounts>({});
  const [appliedFilters, setAppliedFilters] = useState<ConsentsFilters>(
    DEFAULT_CONSENTS_FILTERS
  );
  // Bumped on every refocus (see useFocusEffect below) so `version` changes
  // even when tab/filters didn't - this screen stays mounted underneath
  // consentTerms/connectedServiceDetails, so without this the list would keep
  // showing whatever it last fetched instead of a fresh call when the user is
  // routed back here (e.g. after approving/rejecting/revoking a consent).
  const [focusVersion, setFocusVersion] = useState(0);

  // The filter screen hands its result back via route params (it's already in
  // the stack, so navigating to this screen's name pops back to it and merges
  // params) - pick it up here and clear it so it doesn't get re-applied on
  // every unrelated focus/param change.
  useEffect(() => {
    if (routeParams.appliedFilters) {
      setAppliedFilters(routeParams.appliedFilters);
      navigation.setParams({ appliedFilters: undefined });
    }
  }, [routeParams.appliedFilters, navigation]);

  const isFilterActive = useMemo(
    () =>
      appliedFilters.status.length > 0 ||
      !!appliedFilters.fromDate ||
      !!appliedFilters.toDate ||
      !!appliedFilters.provider,
    [appliedFilters]
  );

  const fetchData = useCallback(
    async ({ pagination }: { pagination?: { offset: number } }) => {
      const offset = pagination?.offset ?? 0;
      // Once any filter is applied, status should reflect only what the user
      // explicitly picked in the filter screen - it must not silently fall
      // back to the tab's status (Current/History), since the filter panel is
      // meant to search across all statuses unless the user narrows it down.
      // The tab-based default only applies when no filter is active at all.
      const status = appliedFilters.status.length
        ? appliedFilters.status.join(',')
        : isFilterActive
        ? undefined
        : selectedTabIndex
        ? OPEN_BANKING_HISTORY_STATUS
        : OPEN_BANKING_DASHBOARD_STATUS_API.AUTHORIZED;

      try {
        const response =
          await API.API_Calls.OpenBankingConsent.getDashBoardData({
            offset,
            limit: CONSENTS_RECORDS_PER_PAGE,
            status,
            fromCreationDate: appliedFilters.fromDate,
            toCreationDate: appliedFilters.toDate,
            TPPId: appliedFilters.provider,
          });

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return { data: [], pagination: { total: offset, offset } };
        }
        const page = getConsentsListPage(response.body, response.pagination);
        const items: ConsentListItem[] = page.consentLists;
        const nextOffset = offset + items.length;
        // The API's own count can be missing/unreliable, so a short (or
        // explicitly flagged) page is treated as authoritative proof there's
        // nothing left - otherwise "load more" would never converge and the
        // list keeps re-requesting the same endpoint forever.
        const isLastPage =
          page.lastRecord || items.length < CONSENTS_RECORDS_PER_PAGE;
        const total = isLastPage
          ? nextOffset
          : Math.max(page.count ?? 0, nextOffset + 1);
        return { data: items, pagination: { total, offset: nextOffset } };
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        return { data: [], pagination: { total: offset, offset } };
      }
    },
    [selectedTabIndex, appliedFilters, isFilterActive, dispatch]
  );

  const isFirstFocus = useRef(true);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      // The initial mount already does a fresh fetch (empty `data` to start
      // with), so only bump on refocuses after that - otherwise every first
      // load would remount ScreenWithListView twice and double the request.
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
      } else {
        setFocusVersion((prev) => prev + 1);
      }

      const fetchTabCounts = async () => {
        try {
          const [currentRes, historyRes] = await Promise.all([
            API.API_Calls.OpenBankingConsent.getDashBoardData({
              offset: 0,
              limit: 1,
              status: OPEN_BANKING_DASHBOARD_STATUS_API.AUTHORIZED,
            }),
            API.API_Calls.OpenBankingConsent.getDashBoardData({
              offset: 0,
              limit: 1,
              status: OPEN_BANKING_HISTORY_STATUS,
            }),
          ]);

          if (!isActive) {
            return;
          }
          setTabCounts({
            current: !currentRes.withError
              ? currentRes.pagination?.TotalRecords ?? 0
              : 0,
            history: !historyRes.withError
              ? historyRes.pagination?.TotalRecords ?? 0
              : 0,
          });
        } catch {
          if (!isActive) {
            return;
          }
          setTabCounts({ current: 0, history: 0 });
        }
      };

      fetchTabCounts();

      return () => {
        isActive = false;
      };
    }, [])
  );

  const tabsList = useMemo(
    () => [
      {
        label: { key: 'OB.Tab.Current' },
        payload: 0,
        count: tabCounts.current,
      },
      {
        label: { key: 'OB.Tab.History' },
        payload: 1,
        count: tabCounts.history,
      },
    ],
    [tabCounts]
  );

  const onSelectionChange = useCallback((index: number) => {
    setSelectedTabIndex(index);
  }, []);

  // Tabs are hidden while a filter is applied, since the filter searches
  // across all statuses. initialIndex keeps the selected chip in sync after
  // ScreenWithListView remounts on tab change (it's keyed by `version`).
  const filterProps = useMemo(
    () =>
      isFilterActive
        ? undefined
        : {
            chipsList: tabsList,
            initialIndex: selectedTabIndex,
            onPress: onSelectionChange,
          },
    [isFilterActive, tabsList, selectedTabIndex, onSelectionChange]
  );

  const emptyViewProps = isFilterActive
    ? EMPTY_CONNECTED_SERVICES_FILTERED_PROPS
    : EMPTY_CONNECTED_SERVICES_PROPS;

  const handleManage = useCallback(
    (item: ConsentListItem) => {
      dispatch(SetIsTabsShowing(false));
      const isHistory =
        item.status !== OPEN_BANKING_DASHBOARD_STATUS.AUTHORIZED &&
        item.status !== OPEN_BANKING_DASHBOARD_STATUS.ACTIVE;

      navigation.navigate(OpenBankingRouteNames.CONNECTED_SERVICE_DETAILS, {
        consentId: item.consentId,
        status: item.status,
        ttpName: item.ttpName,
        lastUpdate: item.lastUpdate,
        statusUpdateDate: item.statusUpdateDate,
        readOnly: isHistory,
      });
    },
    [dispatch, navigation]
  );

  const renderItem = useCallback(
    (item: ConsentListItem) => (
      <ConnectionCard item={item} onPress={handleManage} />
    ),
    [handleManage]
  );

  const openConnectionPopup = useCallback(
    () => setShowConnectionPopup(true),
    []
  );
  const closeConnectionPopup = useCallback(
    () => setShowConnectionPopup(false),
    []
  );

  const onBack = useCallback(() => {
    dispatch(SetIsTabsShowing(true));
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(PrivateRoutes.DASHBOARD);
  }, [dispatch, navigation]);

  const openFilter = useCallback(() => {
    navigation.navigate(OpenBankingRouteNames.CONSENTS_FILTER, {
      currentFilters: appliedFilters,
    });
  }, [navigation, appliedFilters]);

  const version = useMemo(
    () =>
      [
        selectedTabIndex,
        appliedFilters?.status?.join(','),
        appliedFilters?.fromDate ?? '',
        appliedFilters?.toDate ?? '',
        appliedFilters?.provider ?? '',
        focusVersion,
      ].join('|'),
    [selectedTabIndex, appliedFilters, focusVersion]
  );

  return {
    filterProps,
    emptyViewProps,
    fetchData,
    renderItem,
    showConnectionPopup,
    openConnectionPopup,
    closeConnectionPopup,
    onBack,
    openFilter,
    isFilterActive,
    version,
  };
};
