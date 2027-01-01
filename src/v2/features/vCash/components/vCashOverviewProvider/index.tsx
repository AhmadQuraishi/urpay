import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import API from 'src/api';
import {
  JourneyOverviewContext,
  type JourneyOverviewState,
} from '../../hooks/useJourneyOverview';
import { mapJourneyOverview } from '../../utils/overview';

// Fetches the overview once and shares it with every vCash component below.
const VCashOverviewProvider = ({ children }: React.PropsWithChildren) => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState<JourneyOverviewState['data']>();
  const [error, setError] = useState<any>();

  // Only the latest request may update state; unmounting invalidates it too.
  const latestRequest = useRef(0);
  const hasData = useRef(false);

  const fetchData = useCallback(async () => {
    const requestId = ++latestRequest.current;
    setError(undefined);
    try {
      const response = await API.API_Calls.VCash.getJourneyOverview(true);
      if (response.withError) {
        throw response;
      }
      const overview = mapJourneyOverview(response.body);
      if (requestId === latestRequest.current) {
        hasData.current = true;
        setData(overview);
      }
    } catch (error: unknown) {
      // A failed refresh keeps the data that is already on screen.
      if (requestId === latestRequest.current && !hasData.current) {
        setError(error);
      }
    } finally {
      if (requestId === latestRequest.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchData();
    return () => {
      latestRequest.current += 1;
    };
  }, [fetchData]);

  const refresh = useCallback(() => {
    setLoading(!data);
    setRefreshing(!!data);
    void fetchData();
  }, [data, fetchData]);

  const errorProps = useMemo(
    () =>
      error
        ? {
            titleLabel: error.errorCode
              ? API.getErrorMessage(error.errorCode).message
              : { key: '400' },
            cta: { label: { key: 'TryAgain.Button' }, onPress: refresh },
          }
        : undefined,
    [error, refresh]
  );

  const value = useMemo(
    () => ({ data, loading, refreshing, errorProps, refresh }),
    [data, loading, refreshing, errorProps, refresh]
  );

  return (
    <JourneyOverviewContext.Provider value={value}>
      {children}
    </JourneyOverviewContext.Provider>
  );
};

export default React.memo(VCashOverviewProvider);
