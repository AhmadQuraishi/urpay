import { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SetIsTabsShowing, SetNotificationsCounter, SetToast } from 'urpay/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import API from 'src/api';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';
import {
  getNotificationRetained,
  notificationManage,
  NotificationsApiConstants,
} from 'src/v2/features/notifications/apis/apiCalls';
import type { NotificationItem } from 'src/v2/features/notifications/apis/types';
import { NOTIFICATIONS_CONSTANTS } from 'src/v2/features/notifications/constants';
import type { ListViewRequest, ListViewResponse } from 'src/v2/components/organisms/screenListView';

const { NOTIFICATIONS_CLEAR_FUNCTIONS, NOTIFICATION_MANAGE_MODE } = NotificationsApiConstants;
const LIMIT = NOTIFICATIONS_CONSTANTS.PAGINATION.DEFAULT_LIMIT;

export type NotificationListItem = NotificationItem;

export function useNotificationsDashboardController() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const userWallets = useSelector(getUserWallets);
  const walletId = userWallets?.[0]?.id ?? '';

  const [clearAllSheetOpen, setClearAllSheetOpen] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [listVersion, setListVersion] = useState(0);

  useFocusEffect(
    useCallback(() => {
      dispatch(SetIsTabsShowing(false));
      return () => {
        dispatch(SetIsTabsShowing(true));
      };
    }, [dispatch])
  );

  const readAllNotifications = useCallback(async () => {
    try {
      await notificationManage({
        functionId: NOTIFICATIONS_CLEAR_FUNCTIONS.CLEAR_ALL_USER_NOTIFICATIONS,
        messageReadFlag: true,
        mode: NOTIFICATION_MANAGE_MODE.ALL,
      });
      dispatch(SetNotificationsCounter(0));
    } catch (_e) {
      // ignore
    }
  }, [dispatch]);

  const fetchData = useCallback(
    async (request?: ListViewRequest): Promise<ListViewResponse<NotificationListItem>> => {
      const offset = request?.pagination?.offset ?? 0;

      try {
        const response = await getNotificationRetained({
          offset,
          limit: LIMIT,
          relationValue: walletId,
        });

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return { data: [], pagination: null };
        }

        const body = response.body!;
        const list = body.retainedMessagesList ?? [];
        const totalCount = body.transactionsCountDetails?.recordsCount ?? 0;

        dispatch(SetNotificationsCounter(totalCount));
        readAllNotifications();

        const hasMore =
          totalCount !== undefined ? offset + list.length < totalCount : list.length >= LIMIT;

        return {
          data: list,
          pagination: hasMore ? { count: totalCount, offset: offset + LIMIT } : null,
        };
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        return { data: [], pagination: null };
      }
    },
    [walletId, dispatch, readAllNotifications]
  );

  const clearAllNotifications = useCallback(async () => {
    setLoadingAction(true);
    try {
      const response = await notificationManage({
        functionId: NOTIFICATIONS_CLEAR_FUNCTIONS.CLEAR_ALL_USER_NOTIFICATIONS,
        messageDeletedFlag: true,
        mode: NOTIFICATION_MANAGE_MODE.ALL,
      });
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('notifications.messages.2'), 'success'));
      }
      setClearAllSheetOpen(false);
      setListVersion((v) => v + 1);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setLoadingAction(false);
    }
  }, [dispatch, t]);

  const clearOneNotification = useCallback(
    async (messageId: string) => {
      setLoadingAction(true);
      try {
        const response = await notificationManage({
          functionId: NOTIFICATIONS_CLEAR_FUNCTIONS.CLEAR_SPECIFIC_NOTIFICATION,
          messageId,
          messageDeletedFlag: true,
          mode: NOTIFICATION_MANAGE_MODE.SINGLE,
        });
        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          dispatch(SetToast(t('Notification.Clear.SuccessMsg'), 'success'));
          setListVersion((v) => v + 1);
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      } finally {
        setLoadingAction(false);
      }
    },
    [dispatch, t]
  );

  const onNotificationPress = useCallback(
    (item: NotificationItem) => {
      const payload = item?.payload;
      if (!payload?.type) return;
      switch (payload.type) {
        case 'RequestDetails':
          if (payload.id) {
            navigation.navigate(PRV_Routes.MONEY_REQUEST.DASHBOARD, {
              screen: PRV_Routes.MONEY_REQUEST.REQUEST_VIEWER,
              params: { id: payload.id },
            });
          }
          break;
        case 'ShowGroup':
          navigation.navigate(PRV_Routes.EIDIYA.EIDIYA);
          break;
        default:
          break;
      }
    },
    [navigation]
  );

  const openClearAllSheet = useCallback(() => setClearAllSheetOpen(true), []);
  const closeClearAllSheet = useCallback(() => setClearAllSheetOpen(false), []);

  return {
    fetchData,
    clearAllSheetOpen,
    openClearAllSheet,
    closeClearAllSheet,
    clearAllNotifications,
    clearOneNotification,
    onNotificationPress,
    loadingAction,
    listVersion,
  };
}
