// hooks/useSectionListController.ts
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { ActionType, ISectionListRequest, UseControllerProps } from './types';
import { initialState, reducer } from './state';
import { delay } from 'lodash';

const PAGE_SIZE = 20;

export const useController = <T>({
  fetchData,
  pageCount,
  refreshable,
  search,
  filter,
  groupingFunction,
  isIdel,
  version,
  hasMoreResolver,
  skeletonNumber
}: UseControllerProps<T>) => {
  const [state, dispatch] = useReducer(
    reducer,
    initialState<T>(search, filter)
  );

  const requestIDRef = useRef<number>(1);
  const [showSkeleton, setShowSkeleton] = useState<boolean>(false);

  const loadData = useCallback(async () => {

    requestIDRef.current += 1;
    const currentRequestID = requestIDRef.current;
    try {


      dispatch({ type: ActionType.FETCH_START });
      // Build request: prefer parent builder, otherwise default to params/body with limit/offset
      const request: ISectionListRequest = {
        search: state.search,
        filter: state.filter,
        pagination: {
          limit: state?.response?.pagination?.limit || PAGE_SIZE,
          offset: state.refreshing ? 0 : state.responseData?.length || 0,
          total: state?.response?.pagination?.total || 0,
        },
      };


      const res = await fetchData(request);
      // Reducer will calculate hasMore using payload.pagination.total

      setTimeout(() => {

        if (requestIDRef.current !== currentRequestID) return
          ;
        dispatch({ type: ActionType.FETCH_SUCCESS, payload: res });

        if (hasMoreResolver) {
          const hasMoreData = hasMoreResolver(res);
          if (requestIDRef.current !== currentRequestID) return

          dispatch({ type: ActionType.SET_HAS_MORE, payload: hasMoreData });
        }

      }, 0);
      // If parent provided resolver, override hasMore

    } catch (err) {
      if (requestIDRef.current !== currentRequestID) return
        ;
      dispatch({ type: ActionType.FETCH_ERROR });
    }


  }, [
    fetchData,
    state.search,
    state.filter,
    state.responseData?.length,
    state?.response?.pagination?.total,
  ]);

  const handleRefresh = useCallback(() => {
    if (refreshable) {
      dispatch({ type: ActionType.REFRESH });
    }
  }, [refreshable]);

  const handleLoadMore = useCallback(() => {
    if (state.hasMore && !state.loading && !state.refreshing) {
      dispatch({ type: ActionType.FETCH_START });
    }
  }, [state.hasMore, state.loading, state.refreshing]);

  const groupedData = useMemo(

    () => {
      const sections = groupingFunction?.(state.responseData as T[])
      setShowSkeleton(sections?.length === 0 && skeletonNumber ? true : false);
      return sections && sections.length > 0 || !skeletonNumber || !state.loading ? sections :
        [{
          title: "",
          data: new Array(skeletonNumber).fill("")
        },
        {
          title: "",
          data: new Array(skeletonNumber).fill("")
        }];
    },
    [groupingFunction, state.responseData]
  );

  // Update params atomically and refresh
  useEffect(() => {

    const needUpdate = state.search !== search || state.filter !== filter;

    if (needUpdate) {
      // console.log('ActionType.SET_PARAMS_AND_REFRESH', search, filter);
      setImmediate(() => dispatch({
        type: ActionType.SET_PARAMS_AND_REFRESH,
        payload: { search, filter },
      }));
      setTimeout(() => dispatch({ type: ActionType.RESET_AND_RELOAD }), 10);
      // console.log('ActionType.RESET_AND_REFRESH', search, filter);
    }
  }, [search, filter, state.search, state.filter]);

  // Reload when version changes
  useEffect(() => {
    if (version) {
      dispatch({ type: ActionType.RESET_AND_RELOAD });
    }
  }, [version]);

  // Initial load on mount
  useEffect(() => {
    //if (!state.hasFetched && !isIdel && !state.refreshing && !version) {
    if (state.loading || state.refreshing) {
      loadData();
    }
    //}
  }, [state.loading, state.refreshing/*state.hasFetched, isIdel, state.refreshing, version*/]);

  // // Perform refresh loads when flagged
  useEffect(() => {

    dispatch({ type: ActionType.RESET_AND_RELOAD });

  }, []);

  return {
    data: groupedData,
    loading: state.loading,
    refreshing: state.refreshing,
    error: state.error,
    hasFetched: state.hasFetched,
    handleRefresh,
    handleLoadMore,
    showSkeleton
  };
};