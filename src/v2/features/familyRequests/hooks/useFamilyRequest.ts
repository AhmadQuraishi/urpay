import {useCallback, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {getFamilyRequests as getFamilyRequestsApi, getErrorMessage} from '../api';
import {FamilyRequestItem, FamilyRequestStatus} from '../api/types';
import {ITEMS_PER_PAGE, REQUEST_USER_ROLE, STATUS_CATEGORIES} from '../constant';
import {isFamilyRequestError} from '../utils/isError';
import {useKidAccount} from './useKidAccount';

type UseFamilyRequestReturn = {
  isSubmitting: boolean;
  getFamilyRequests: (pageNumber?: number) => Promise<void>;
  requests: FamilyRequestItem[];
  onLoadMoreRequests: () => Promise<void>;
  onRefreshRequestList: () => Promise<void>;
  onTabChanged: (tabIndex: number) => Promise<void>;
  onRefreshRequest: (
    status?: FamilyRequestStatus | boolean,
    tabChanged?: boolean,
  ) => Promise<void>;
  setIsSubmitting: (value: boolean) => void;
  selectedTabIndex: number;
};

export const useFamilyRequest = (): UseFamilyRequestReturn => {
  const dispatch = useDispatch();
  const {isKidAccount} = useKidAccount();

  const [selectedTabIndex, setSelectedTabIndex] = useState(0);
  const [requests, setRequests] = useState<FamilyRequestItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const requestUserRole = isKidAccount
    ? REQUEST_USER_ROLE.REQUESTER
    : REQUEST_USER_ROLE.RECEIVER;

  const searchValues = useRef<{
    requestUserRole: string;
    statusCategory: string;
  }>({
    requestUserRole,
    statusCategory: STATUS_CATEGORIES.PENDING,
  });
  const loading = useRef(false);
  const paginationDetails = useRef<{limit: number; totalRecords: number | null}>(
    {limit: ITEMS_PER_PAGE, totalRecords: null},
  );
  const currentPage = useRef(0);

  const getFamilyRequests = useCallback(
    async (pageNumber = 0) => {
      setIsSubmitting(true);
      try {
        const response = await getFamilyRequestsApi({
          limit: paginationDetails.current.limit,
          offset: pageNumber * paginationDetails.current.limit,
          requestUserRole: searchValues.current.requestUserRole as
            | 'RECEIVER'
            | 'REQUESTER',
          statusCategory: searchValues.current.statusCategory as
            | 'PENDING'
            | 'CLOSED',
          invalidateCache: true,
        });
        setIsSubmitting(false);
        if (response.withError === true) {
          dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        paginationDetails.current = {
          ...paginationDetails.current,
          totalRecords: response?.familyRequestsCount,
        };
        if (pageNumber === 0) {
          setRequests(response.familyRequests);
        } else {
          setRequests(pre => [...pre, ...response.familyRequests]);
        }
      } catch (e: any) {
        setIsSubmitting(false);
        if (isFamilyRequestError(e?.errorCode)) {
          setRequests([]);
        } else {
          dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
        }
      }
    },
    [dispatch],
  );

  const applySearch = useCallback(
    (tabIndex: number) => {
      searchValues.current.requestUserRole = requestUserRole;
      searchValues.current.statusCategory =
        tabIndex === 0 ? STATUS_CATEGORIES.PENDING : STATUS_CATEGORIES.CLOSED;
    },
    [requestUserRole],
  );

  const onLoadMoreRequests = useCallback(async () => {
    if (loading.current) return;
    loading.current = true;
    if (
      currentPage.current * paginationDetails.current.limit >=
      (paginationDetails.current?.totalRecords || 0)
    ) {
      loading.current = false;
      return;
    }
    currentPage.current = currentPage.current + 1;
    applySearch(selectedTabIndex);
    await getFamilyRequests(currentPage.current);
    loading.current = false;
  }, [selectedTabIndex, getFamilyRequests, applySearch]);

  const onRefreshRequestList = useCallback(async () => {
    currentPage.current = 0;
    applySearch(selectedTabIndex);
    await getFamilyRequests(0);
  }, [selectedTabIndex, getFamilyRequests, applySearch]);

  const onTabChanged = useCallback(
    async (selectedIndex: number) => {
      if (selectedIndex === selectedTabIndex) return;
      currentPage.current = 0;
      setSelectedTabIndex(selectedIndex);
      applySearch(selectedIndex);
      await getFamilyRequests(0);
    },
    [selectedTabIndex, getFamilyRequests, applySearch],
  );

  const onRefreshRequest = useCallback(
    async (status?: FamilyRequestStatus | boolean, tabChanged?: boolean) => {
      currentPage.current = 0;
      const targetTab = status && tabChanged === undefined ? 0 : 1;
      setSelectedTabIndex(targetTab);
      applySearch(targetTab);
      await getFamilyRequests(0);
    },
    [getFamilyRequests, applySearch],
  );

  return {
    isSubmitting,
    getFamilyRequests,
    requests,
    onLoadMoreRequests,
    onRefreshRequestList,
    onTabChanged,
    onRefreshRequest,
    setIsSubmitting,
    selectedTabIndex,
  };
};
