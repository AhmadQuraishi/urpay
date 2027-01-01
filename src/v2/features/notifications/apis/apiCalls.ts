/**
 * Notifications Feature - API Service
 * Wraps global Notifications API and returns typed/mapped responses.
 */

import API from 'src/api';
import {
  mapNotificationRetainedRes,
  mapPromotionsRetainedRes,
} from './mapping';
import type {
  NotificationRetainedReq,
  NotificationRetainedRes,
  NotificationManageReq,
  PromotionsRetainedReq,
  PromotionsRetainedRes,
  PromotionsManageReq,
} from './types';

const NOTIFICATION_RELATION_TYPES = {
  WALLET_NUM: 'WALLET_NUMBER',
} as const;

const NOTIFICATIONS_CLEAR_FUNCTIONS = {
  CLEAR_SPECIFIC_NOTIFICATION: '0001',
  CLEAR_ALL_USER_NOTIFICATIONS: '0002',
} as const;

const NOTIFICATION_MANAGE_MODE = {
  ALL: 'A',
  SINGLE: 'S',
} as const;

/**
 * Fetch retained notifications (transaction notifications) for the wallet.
 */
export async function getNotificationRetained(
  req: Omit<NotificationRetainedReq, 'notificationMethod' | 'relationType' | 'relationValue'> & {
    relationValue: string;
  }
): Promise<{ withError: boolean; errorCode?: any; body: NotificationRetainedRes | null }> {
  const response = await API.API_Calls.Notifications.notificationRetained({
    notificationMethod: 'INBOX',
    offset: req.offset,
    limit: req.limit,
    relationType: NOTIFICATION_RELATION_TYPES.WALLET_NUM,
    relationValue: req.relationValue,
    includeDeletedMessages: 'N',
    includeReadMessages: 'Y',
  });

  if (response.withError) {
    return {
      withError: true,
      errorCode: response.errorCode,
      body: null,
    };
  }

  const mapped = mapNotificationRetainedRes(response.body);
  return {
    withError: false,
    body: mapped ?? { transactionsCountDetails: { recordsCount: 0, returnedRecords: 0 }, retainedMessagesList: [] },
  };
}

/**
 * Mark all notifications as read or delete (manage).
 */
export async function notificationManage(
  req: NotificationManageReq
): Promise<{ withError: boolean; errorCode?: any; body: {} }> {
  const response = await API.API_Calls.Notifications.notificationManage({
    messageId: req.messageId,
    messageReadFlag: req.messageReadFlag,
    messageDeletedFlag: req.messageDeletedFlag,
    functionId: req.functionId,
    mode: req.mode,
  });

  if (response.withError) {
    return { withError: true, errorCode: response.errorCode, body: {} };
  }
  return { withError: false, body: response.body ?? {} };
}

/**
 * Fetch promotional messages.
 */
export async function getPromotionsRetained(
  req: PromotionsRetainedReq
): Promise<{ withError: boolean; errorCode?: any; body: PromotionsRetainedRes | null }> {
  const response = await API.API_Calls.Notifications.promotionsRetained({
    offset: req.offset,
    limit: req.limit,
  });

  if (response.withError) {
    return {
      withError: true,
      errorCode: response.errorCode,
      body: null,
    };
  }

  const mapped = mapPromotionsRetainedRes(response.body);
  return {
    withError: false,
    body:
      mapped ?? {
        transactionsCountDetails: { recordsCount: 0, returnedRecords: 0 },
        promotionalMessagesList: [],
      },
  };
}

/**
 * Mark promotions as read (manage) with current timestamp.
 */
export async function promotionsManage(
  req: PromotionsManageReq
): Promise<{ withError: boolean; errorCode?: any }> {
  try {
    await API.API_Calls.Notifications.promotionsManage({
      timeStamp: req.timeStamp,
    });
    return { withError: false };
  } catch (e: any) {
    return { withError: true, errorCode: e?.errorCode };
  }
}

export const NotificationsApiConstants = {
  NOTIFICATION_RELATION_TYPES,
  NOTIFICATIONS_CLEAR_FUNCTIONS,
  NOTIFICATION_MANAGE_MODE,
} as const;
