import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

//  * - If user has any money gifts or DMP gifts -> go directly to dashboard
//  * - Otherwise -> show intro screen
const useGiftEntry = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const haveGiftTransactions = useCallback(async (): Promise<boolean> => {
    try {
      const response = await API.API_Calls.SendGift.GetGiftRequest({
        limit: 20,
        offset: 0,
        onlyPending: false,
        requestUserRole:
          API.CONSTANTS.REQUEST_SEND_GIFT_LIST_USER_ROLE.RECEIVER,
        isAllRequestsCountRequired: true,
      });

      if (response.withError === true) {
        return false;
      }

      const body = response.body || {};

      const giftRequestsCount = body.giftRequestsCount ?? 0;
      const giftRequestsLength = Array.isArray(body.giftRequests)
        ? body.giftRequests.length
        : 0;
      const totalReceived = body.totalReceivedRequestsCount ?? 0;
      const totalSent = body.totalSentRequestsCount ?? 0;

      return (
        giftRequestsCount > 0 ||
        giftRequestsLength > 0 ||
        totalReceived > 0 ||
        totalSent > 0
      );
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      return false;
    }
  }, [dispatch]);

  const getGiftsHistory = useCallback(async (): Promise<boolean> => {
    try {
      // First try with isSender: true
      const senderResponse = await API.API_Calls.Store.getDMPGiftsHistory({
        isSender: true,
        pageSize: 1,
        currentPage: 1,
      });

      if (senderResponse.withError) {
        return false;
      }

      const senderBody: any = senderResponse.body || {};
      const hasSenderGifts =
        (senderBody.total_count ?? 0) > 0 ||
        (Array.isArray(senderBody.items) ? senderBody.items.length : 0) > 0;

      if (hasSenderGifts) {
        return true;
      }

      // If no sender gifts found, try with isSender: false
      const receiverResponse = await API.API_Calls.Store.getDMPGiftsHistory({
        isSender: false,
        pageSize: 1,
        currentPage: 1,
      });

      if (receiverResponse.withError) {
        return false;
      }

      const receiverBody: any = receiverResponse.body || {};
      return (
        (receiverBody.total_count ?? 0) > 0 ||
        (Array.isArray(receiverBody.items) ? receiverBody.items.length : 0) > 0
      );
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      return false;
    }
  }, [dispatch]);

  const navigateToGiftEntry = useCallback(async () => {
    const [haveGifts, haveDMPGifts] = await Promise.all([
      haveGiftTransactions(),
      getGiftsHistory(),
    ]);

    if (haveGifts || haveDMPGifts) {
      navigation.navigate(PrivateRoutes.GIFT.INTRO, {
        screen: PrivateRoutes.GIFT.DASHBOARD,
      });
    } else {
      navigation.navigate(PrivateRoutes.GIFT.INTRO);
    }
  }, [haveGiftTransactions, getGiftsHistory, navigation]);

  return {
    navigateToGiftEntry,
  };
};

export default useGiftEntry;


