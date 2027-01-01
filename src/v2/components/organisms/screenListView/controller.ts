import { useState, useEffect, useCallback, useRef } from 'react';
import { ListViewRequest, ListViewResponse } from '.';

export interface UseControllerProps<T> {
  fetchData: (request: ListViewRequest) => Promise<ListViewResponse<T>>;
  pageCount: number;
  refreshable: boolean;
  search?: string;
  filter?: any;
  isIdel?: boolean;
  version?: string
}

export const useController = <T>({
  fetchData,
  search,
  filter,
  isIdel=false,
  version
}: UseControllerProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const lastResponse = useRef<any>()
  const lastRequestID = useRef<number>()
  // const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(!isIdel);
  const [refreshing, setRefreshing] = useState(false);
  // const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);
  // const [hasMore, setHasMore] = useState(true);

  const loadData =
    async () => {
      try {
        lastRequestID.current = new Date().getTime()
        const currentRequestID = lastRequestID.current;
        const request: ListViewRequest = {
          search,
          filter,
          pagination: lastResponse?.current?.pagination,
        };

        const response = await fetchData(request);
        if(currentRequestID != lastRequestID.current){
          return;
        }
        const newData = response.data;
        lastResponse.current = response
        setData((prev) => [...prev, ...newData]);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(true);

      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    }

  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => {
      setData([])
      lastResponse.current = null
      setLoading(!isIdel)
    }, 0)
  }, [isIdel]);

  const handleLoadMore = useCallback(() => {
    const pagination = lastResponse.current?.pagination;
    if (!pagination) {
      return;
    }
    const total = pagination.total ?? pagination.count;
    const hasMore = total == null ? true : !pagination.isCompleted && data.length < total;
    if (pagination && hasMore) {
      setLoading(!isIdel)
    }
  }, [isIdel, data.length]);

  useEffect(() => {
    // if (!!version) {
      setRefreshing(false)
      setData([])
      lastResponse.current = null
      setLoading(!isIdel)
    // }
  }, [version, filter, search, isIdel]);

  useEffect(() => {
    if (loading) {
      loadData();
    }
  }, [loading]);

  return {
    data,
    loading,
    refreshing,
    error,
    handleRefresh,
    handleLoadMore,
  };
};
