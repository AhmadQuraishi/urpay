import {useState, useRef, useEffect} from 'react';
import API from 'src/api';
import {TICKET_STATUS_CATEGORIES} from '../../constants';
import {useCheckTicketLimit} from '../../hooks';

const LIMIT = 20;

export const useController = () => {
  const [tickets, setTickets] = useState([]);
  const [isInitialLoading, setIsInitialLoading] = useState(false);
  const [hasError, setHasError] = useState(null);
  const [status, setStatus] = useState(TICKET_STATUS_CATEGORIES.OPENED);
  const totalCount = useRef(0);
  const offset = useRef(0);
  const loadedCount = useRef(0);
  const {gotSelectedCategory, loading: isCheckingTicketLimit} =
    useCheckTicketLimit();

  const loadTickets = async (offsetValue = 0, loadAll = false) => {
    if (offsetValue === 0) setIsInitialLoading(true);
    setHasError(null);

    try {
      let limit = LIMIT;

      if (loadAll) {
        if (totalCount.current <= 0) return; // No tickets to load
        limit = totalCount.current; // Load ALL tickets
      }

      const response = await API.API_Calls.HelpCenterAndSupport.getTicketList({
        statusCategory: status,
        offset: offsetValue,
        limit: limit,
      });

      if (response.withError) {
        setHasError(response.errorCode);
        return;
      }

      const records = response.body?.caseRecords || [];
      totalCount.current = response.body?.totalCount ?? 0;

      // Update offset based on whether we're loading all or paginating
      if (loadAll) {
        offset.current = Math.ceil(loadedCount.current / LIMIT) + 1;
      } else {
        offset.current = offsetValue / LIMIT + 1;
      }

      loadedCount.current += records.length;

      if (loadAll) {
        setTickets(records); // Replace with all tickets when loading all
      } else {
        setTickets((prev) => [...prev, ...records]); // Append for pagination
      }
    } catch (error) {
      setHasError(error?.errorCode || 'Unexpected error');
    } finally {
      if (offsetValue === 0) setIsInitialLoading(false);
    }
  };

  const fetchMore = async () => {
    if (loadedCount.current < totalCount.current) {
      const nextOffset = 0; // Start from beginning to get ALL tickets
      await loadTickets(nextOffset, true);
    }
  };

  const reset = () => {
    setTickets([]);
    totalCount.current = 0;
    offset.current = 0;
    loadedCount.current = 0;
    setHasError(null);
  };

  const fetchInitial = async () => {
    reset();
    await loadTickets(0);
  };

  const setActiveTab = (index) => {
    const statusCategory =
      index === 0
        ? TICKET_STATUS_CATEGORIES.OPENED
        : TICKET_STATUS_CATEGORIES.COMPLETED;
    setStatus(statusCategory);
  };

  useEffect(() => {
    fetchInitial();
  }, [status]);

  return {
    tickets,
    isInitialLoading: isInitialLoading || isCheckingTicketLimit,
    hasError,
    fetchInitial,
    fetchMore,
    reset,
    activeTab: status === TICKET_STATUS_CATEGORIES.OPENED ? 0 : 1,
    setActiveTab,
    gotSelectedCategory,
  };
};
