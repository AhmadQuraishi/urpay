import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {useCallback, useState, useMemo, useRef, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';
import type {
  GiftRequestType,
  GiftThemeType,
} from 'src/v2/features/gift/apis/types';
import {SendGiftType} from 'urpay/redux/types';
import {GIFT_CONSTANTS} from 'src/v2/features/gift/constants';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {DMPGiftHistoryItem} from 'src/v2/features/marketplace/api/marketplace.types';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const [selectedTab, setSelectedTab] = useState(0); // 0 = Sent, 1 = Received

  useFocusEffect(
    useCallback(() => {
      dispatch(SetIsTabsShowing(false));
      // Refresh data when screen comes into focus (e.g., after sending/receiving gift)
      return () => {
        dispatch(SetIsTabsShowing(true));
      };
    }, [dispatch])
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

  // Chips/Tabs configuration
  const chipsList = useMemo(
    () => [
      {id: 'sent', label: {key: 'Sent.Tab'}, type: 'sent', index: 0},
      {id: 'received', label: {key: 'Received.Tab'}, type: 'received', index: 1},
    ],
    []
  );

  const mergeGiftData = (
    cashGiftHistory: GiftRequestType[],
    storeGiftHistory: DMPGiftHistoryItem[]
  ): GiftRequestType[] => {
    let mergedData = cashGiftHistory?.map((item: GiftRequestType) => {
      return {
        ...item,
        giftSource: 'Cash' as SendGiftType,
      };
    });
    if (storeGiftHistory?.length === 0) {
      return mergedData;
    }
    const migratedStoreGifts: GiftRequestType[] = storeGiftHistory?.map(
      (item: DMPGiftHistoryItem) => {
        const giftRequest: GiftRequestType = {
          requestId: item?.order_id,
            giftType: `GiftTypes.${item?.occasion_code}`,
          giftTheme: item?.occasion_code?.split('-')[1],
          receiverName: item?.receiver_name,
          requesterName: item?.sender_name,
          creationDateAndTime: item?.created_at,
          status: item?.is_expired
            ? 'EXPIRED'
            : item?.is_opened
              ? 'OPENED'
              : 'NOT_OPENED',
          giftSource: 'Store' as SendGiftType,
        };
        return giftRequest;
      }
    );
    mergedData = [...mergedData, ...migratedStoreGifts].sort((a, b) => {
      return (
        new Date(b.creationDateAndTime).getTime() -
        new Date(a.creationDateAndTime).getTime()
      );
    });
    return mergedData;
  };

  // Fetch gift data from API
  const fetchGiftData = useCallback(
    async (
      request?: ListViewRequest
    ): Promise<ListViewResponse<GiftRequestType>> => {
      const limit = GIFT_CONSTANTS.PAGINATION.DEFAULT_LIMIT;
      const storePagination = request?.pagination?.storePagination;
      const cashPagination = request?.pagination?.cashPagination;
      if (storePagination?.isCompleted && cashPagination?.isCompleted) {
        return {
          data: [],
          pagination: null,
        };
      }
      // Determine requestUserRole based on tab
      // Tab 0 (Sent) = REQUESTER, Tab 1 (Received) = RECEIVER
      const requestUserRole =
        selectedTab === 0
          ? GIFT_CONSTANTS.USER_ROLE.REQUESTER
          : GIFT_CONSTANTS.USER_ROLE.RECEIVER;
      const isSender = requestUserRole === GIFT_CONSTANTS.USER_ROLE.REQUESTER;

      const [store, cash] = await Promise.all([
        !storePagination?.isCompleted
          ? API.API_Calls.Store.getDMPGiftsHistory({
              isSender,
              pageSize: limit,
              currentPage: storePagination?.offset ?? 0,
            })
          : null,
        !cashPagination?.isCompleted
          ? API.API_Calls.SendGift.GetGiftRequest({
              limit,
              offset: cashPagination?.offset ?? 0,
              onlyPending: false,
              requestUserRole,
              sortByDate: true,
            })
          : null,
      ]);

      // Handle error response
      if (cash?.withError === true || store?.withError === true) {
        dispatch(
          SetToast(
            API.getErrorMessage(cash?.errorCode || store?.errorCode),
            'danger'
          )
        );
        return {
          data: [],
          pagination: {
            cashPagination: {isCompleted: true},
            storePagination: {isCompleted: true},
          },
        };
      }
      const mergedData =
        mergeGiftData(
          cash?.body?.giftRequests || [],
          store?.body?.items || []
        ) || [];
      // Extract data from response
      const cashTotalCount = cash?.body?.giftRequestsCount || 0;
      const storeTotalCount = store?.body?.total_count || 0;

      // When there is no data at all, stop pagination to avoid infinite loop
      if (cashTotalCount === 0 && storeTotalCount === 0) {
        return {
          data: [],
          pagination: null,
        };
      }

      // Return in the format expected by ScreenListView
      return {
        data: mergedData,
        pagination: {
          ...request?.pagination,
          cashPagination: cashPagination?.isCompleted
            ? cashPagination
            : {
                offset: (cashPagination?.offset ?? 0) + 1,
                count: cashTotalCount,
                isCompleted:
                  ((cashPagination?.offset ?? 0) + 1) * limit >= cashTotalCount,
              },
          storePagination: storePagination?.isCompleted
            ? storePagination
            : {
                offset: (storePagination?.offset ?? 0) + 1,
                count: storeTotalCount,
                isCompleted:
                  ((storePagination?.offset ?? 0) + 1) * limit >=
                  storeTotalCount,
              },
        },
      };
    },
    [selectedTab, dispatch]
  );

  // Handle tab change
  const handleTabChange = useCallback((index: number) => {
    setSelectedTab(index);
  }, []);

  // Handle gift item press
  const handleGiftPress = useCallback(
    (gift: GiftRequestType, giftTheme: GiftThemeType) => {
      const isReceived = selectedTab === 1;
      console.log('recipientName', isReceived, giftTheme, gift);

      // Don't allow opening expired gifts from received tab (matching old code logic)
      if (
        isReceived &&
        gift.status === 'EXPIRED' &&
        gift?.giftSource === 'Store'
      ) {
        return;
      }

      navigation.navigate(PRV_Routes.GIFT.DETAILS, {
        giftDetails: gift,
        giftTheme,
        isReceived,
      });
    },
    [selectedTab, navigation]
  );

  return {
    fetchGiftData,
    chipsList,
    selectedTab,
    handleTabChange,
    handleGiftPress,
    version
  };
};

export default useController;
