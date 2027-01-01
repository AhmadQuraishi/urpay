//@flow

import getTestId from 'urpay/utils/getTestId';
import type {GetFamilyRequestDetailsResType} from '../api/familyRequests.types';

import API from '../../../api';
import {SetToast} from '../../../redux/redux.actions/setToast';
import {isFamilyRequestError} from '../utils/isError';
import {useKidAccount} from './useKidAccount';

import {useCallback, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';

type ReturnType = {
  isSubmitting: boolean,
  getFamilyRequests: (pageNumber?: number) => Promise<void>,
  requests: GetFamilyRequestDetailsResType[],
  onLoadMoreRequests: () => Promise<void>,
  onRefreshRequestList: () => Promise<void>,
  onTabChanged: (tabIndex: number) => Promise<void>,
  onRefreshRequest: (
    status: GetFamilyRequestDetailsResType['status'],
    tabChanged: boolean
  ) => Promise<void>,
  setIsSubmitting: (value: boolean) => void,
  selectedTabIndex: number,
};

export const useFamilyRequest = (): ReturnType => {
  const dispatch = useDispatch();
  const {isKidAccount} = useKidAccount();

  const [selectedTabIndex, setSelectedTabIndex] = useState(0);
  const [requests, setRequests] = useState<GetFamilyRequestDetailsResType[]>(
    []
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const searchValues = useRef<{
    onlyPending: boolean,
    requestUserRole: string,
    statusCategory: string,
  }>({
    onlyPending: true,
    requestUserRole: !isKidAccount
      ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
      : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER,
    statusCategory: API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.PENDING,
  });
  const loading = useRef(false);
  const paginationDetails = useRef<{
    limit: number,
    totalRecords: number | null,
  }>({limit: 10, totalRecords: null});
  const currentPage = useRef(0);

  const getFamilyRequests = useCallback(
    async (pageNumber: number = 0) => {
      setIsSubmitting(true);
      try {
        const response = await API.API_Calls.FamilyRequest.getFamilyRequests({
          limit: paginationDetails.current.limit,
          offset: pageNumber * paginationDetails.current.limit,
          requestUserRole: searchValues.current.requestUserRole,
          statusCategory: searchValues.current.statusCategory,
          invalidateCache: true,
        });
        if (response.withError === true) {
          setIsSubmitting(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          setIsSubmitting(false);
          paginationDetails.current = {
            ...paginationDetails.current,
            totalRecords: response?.familyRequestsCount,
          };
          if (pageNumber === 0) {
            setRequests([]);
            setRequests(response.familyRequests);
          } else {
            setRequests((pre) => [...pre, ...response.familyRequests]);
          }
        }
      } catch (e) {
        setIsSubmitting(false);
        if (isFamilyRequestError(e.errorCode)) {
          setRequests([]);
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      }
    },
    [dispatch]
  );

  const onLoadMoreRequests = useCallback(async () => {
    if (!loading.current) {
      loading.current = true;
      if (
        currentPage.current * paginationDetails.current.limit >=
        (paginationDetails.current?.totalRecords || 0)
      ) {
        loading.current = false;
        return;
      }
      currentPage.current = currentPage.current + 1;
      if (selectedTabIndex === 0) {
        (searchValues.current.requestUserRole = !isKidAccount
          ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
          : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
          (searchValues.current.statusCategory =
            API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.PENDING);
        await getFamilyRequests(currentPage.current);
      } else {
        (searchValues.current.requestUserRole = !isKidAccount
          ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
          : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
          (searchValues.current.statusCategory =
            API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.CLOSED);
        await getFamilyRequests(currentPage.current);
      }
      loading.current = false;
      return;
    }
  }, [selectedTabIndex, getFamilyRequests, isKidAccount]);

  const onRefreshRequestList = useCallback(async () => {
    currentPage.current = 0;
    if (selectedTabIndex === 0) {
      (searchValues.current.requestUserRole = !isKidAccount
        ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
        : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
        (searchValues.current.statusCategory =
          API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.PENDING);
      await getFamilyRequests(0);
    } else {
      (searchValues.current.requestUserRole = !isKidAccount
        ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
        : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
        (searchValues.current.statusCategory =
          API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.CLOSED);

      await getFamilyRequests(0);
    }
  }, [selectedTabIndex, getFamilyRequests, isKidAccount]);

  const onTabChanged = useCallback(
    async (selectedIndex: number) => {
      if (selectedIndex !== selectedTabIndex) {
        currentPage.current = 0;
        setSelectedTabIndex(selectedIndex);
        switch (selectedIndex) {
          case 0:
            (searchValues.current.requestUserRole = !isKidAccount
              ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
              : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
              (searchValues.current.statusCategory =
                API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.PENDING);
            await getFamilyRequests(0);
            break;
          case 1:
            (searchValues.current.requestUserRole = !isKidAccount
              ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
              : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
              (searchValues.current.statusCategory =
                API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.CLOSED);

            await getFamilyRequests(0);
            break;
          default:
        }
      }
    },
    [selectedTabIndex, getFamilyRequests, isKidAccount]
  );

  const onRefreshRequest = useCallback(
    async (
      status: GetFamilyRequestDetailsResType['status'],
      tabChanged: boolean
    ) => {
      currentPage.current = 0;
      if (status && tabChanged === undefined) {
        (searchValues.current.requestUserRole = !isKidAccount
          ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
          : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
          (searchValues.current.statusCategory =
            API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.PENDING);
        setSelectedTabIndex(0);
        await getFamilyRequests(0);
      } else {
        (searchValues.current.requestUserRole = !isKidAccount
          ? API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER
          : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER),
          (searchValues.current.statusCategory =
            API.CONSTANTS.FAMILY_REQUEST_STATUS_CATEGORY.CLOSED);
        setSelectedTabIndex(1);
        await getFamilyRequests(0);
      }
    },
    [isKidAccount, getFamilyRequests]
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
