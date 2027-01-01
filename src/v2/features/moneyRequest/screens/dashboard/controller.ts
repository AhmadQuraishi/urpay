import {useNavigation, useRoute} from '@react-navigation/native';
import {useCallback, useState, useMemo, useRef, useEffect} from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import API from 'src/api';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {useMoneyRequestContext} from '../../context';
import {useMoneyRequestEntry} from '../../hooks';

type MoneyRequestItem = {
  id: string;
  amount: {
    currency: string;
    value: number;
  };
  receiverNameEn: string;
  receiverNameAr: string;
  requesterNameEn: string;
  requesterNameAr: string;
  status: string;
  requestDateAndTime: string;
  payload: {
    type: string;
    id: string;
  };
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const {resetMoneyRequestData} = useMoneyRequestContext();
  const initialTabParam = route?.params?.initialTab;
  const [selectedTab, setSelectedTab] = useState<0 | 1>(
    initialTabParam === 'sent' ? 1 : 0
  );


    const [version, setVersion] = useState(0);
    const isFirstFocus = useRef(true);
  
    useEffect(() => {
      const unsubscribe = navigation.addListener('focus', () => {
        if (isFirstFocus.current) {
          isFirstFocus.current = false;
          return;
        }
        setVersion(v => v + 1);
      });
      return unsubscribe;
    }, [navigation]);


  // Money Request Entry hook for bottom sheet
  const {
    moneyRequestSheetRef,
    handleMoneyRequestDashboard,
    handleMoneyRequestQRCode,
  } = useMoneyRequestEntry();

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () => [
      {
        label: {key: 'Received.Tab'},
        payload: 'received',
      },
      {
        label: {key: 'Sent.Tab'},
        payload: 'sent',
      },
    ],
    []
  );

  /**
   * Fetches a single page of money requests from the API
   */
  const fetchRequestsPage = useCallback(
    async (
      userRole: 'REQUESTER' | 'RECEIVER',
      offset: number,
      limit: number
    ) => {
      try {
        const response =
          await API.API_Calls.MoneyRequest.moneyRequestListInquiry({
            limit,
            offset,
            onlyPending: false,
            requestUserRole: userRole,
          });

        if (response.withError === false && response.body) {
          const items: MoneyRequestItem[] = response.body.moneyRequests || [];
          const totalCount: number = response.body.moneyRequestsCount || 0;
          return {items, totalCount};
        }
        return {items: [] as MoneyRequestItem[], totalCount: 0};
      } catch (error) {
        console.error('Error fetching money requests:', error);
        return {items: [] as MoneyRequestItem[], totalCount: 0};
      }
    },
    []
  );

  const fetchData = useCallback(
    async (
      request?: ListViewRequest
    ): Promise<ListViewResponse<MoneyRequestItem>> => {
      const userRole = selectedTab === 0 ? 'RECEIVER' : 'REQUESTER';


      const currentOffset = request?.pagination?.offset ?? 0;
      const pageLimit = request?.pagination?.limit ?? 20;

      const {items, totalCount} = await fetchRequestsPage(
        userRole,
        currentOffset,
        pageLimit
      );

      let filtered = [...items];
      if (request?.search) {
        const searchLower = request.search.toLowerCase();
        filtered = filtered.filter((item) => {
          const requesterName = item.requesterNameEn?.toLowerCase() || '';
          const receiverName = item.receiverNameEn?.toLowerCase() || '';
          return (
            requesterName.includes(searchLower) ||
            receiverName.includes(searchLower)
          );
        });
      }


      if (currentOffset >= totalCount || totalCount === 0) {
        return {
          data: filtered,
          pagination: undefined,
        };
      }

      const nextOffset = currentOffset + pageLimit;

      const hasMore = nextOffset < totalCount;

      return {
        data: filtered,
        pagination: hasMore
          ? {
              total: totalCount,
              offset: nextOffset,
              limit: pageLimit,
            }
          : undefined, 
      };
    },
    [selectedTab, fetchRequestsPage]
  );

  const handleTabChange = useCallback((index: number) => {
    setSelectedTab(index as 0 | 1);
  }, []);

  const handleRequestPress = useCallback(
    (item: MoneyRequestItem) => {
      navigation.navigate(PRV_Routes.MONEY_REQUEST.REQUEST_VIEWER, {
        id: item.id,
      });
    },
    [navigation]
  );

  const handleNewRequest = useCallback(() => {
    resetMoneyRequestData();
    navigation.navigate(PRV_Routes.MONEY_REQUEST.CONTACT_SELECTION);
  }, [navigation, resetMoneyRequestData]);

  return {
    fetchData,
    chipsList,
    selectedTab,
    handleTabChange,
    handleRequestPress,
    handleNewRequest,
    version: version.toString(),
    moneyRequestSheetRef,
    handleMoneyRequestDashboard,
    handleMoneyRequestQRCode,
  };
};

export default useController;
