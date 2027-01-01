/**
 * Notifications Feature - API Response Mapping
 * Transforms global API responses into feature domain types (normalize dates, types).
 */

import _ from 'lodash';
import moment from 'moment';
import type {
  NotificationItem,
  NotificationRetainedRes,
  PromotionItem,
  PromotionsRetainedRes,
} from './types';

function formatReceivedDate(receivedDate: any): string {
  if (!receivedDate) return '';
  if (typeof receivedDate === 'string') return receivedDate;
  if (receivedDate?.format) return moment(receivedDate).format('YYYY-MM-DDTHH:mm:ss');
  return String(receivedDate);
}

function mapPayload(payloadList: any[] | undefined): { type: string | null; id: string | null } {
  if (!payloadList?.length) return { type: null, id: null };
  const payloadTypeResult = _.find(payloadList, { payloadCode: 'Action' });
  const payloadType = payloadTypeResult?.payloadValue ?? null;
  const payloadIdResult = _.find(payloadList, (x: any) => x.payloadCode !== 'Action');
  const payloadId = payloadIdResult?.payloadValue ?? null;
  return { type: payloadType, id: payloadId };
}

/**
 * Map a single notification item (global API may return receivedDate as moment).
 */
export function mapNotificationItem(raw: any): NotificationItem {
  const receivedDate = raw.receivedDate;
  const dateStr = raw.date ?? (receivedDate ? moment(receivedDate).format('MM.DD.YYYY') : '');
  return {
    messageId: raw.messageId,
    notificationMethod: raw.notificationMethod,
    messageHeader: raw.messageHeader,
    messageBody: raw.messageBody,
    parametersList: raw.parametersList,
    readMessageFlg: raw.readMessageFlg,
    deletedMessageFlg: raw.deletedMessageFlg,
    receivedDate: formatReceivedDate(receivedDate),
    timeFormat: raw.timeFormat,
    date: dateStr,
    eventCode: raw.eventCode,
    payload: raw.payload ?? mapPayload(raw.payloadList),
  };
}

/**
 * Map API retained-messages response body to NotificationRetainedRes
 */
export function mapNotificationRetainedRes(body: any): NotificationRetainedRes | null {
  if (!body?.retainedMessagesList) return null;
  const list = body.retainedMessagesList.map((item: any) => mapNotificationItem(item));
  return {
    transactionsCountDetails: body.transactionsCountDetails ?? {
      recordsCount: 0,
      returnedRecords: 0,
    },
    retainedMessagesList: list,
  };
}

/**
 * Map a single promotion item (receivedDate may be string or moment).
 */
export function mapPromotionItem(raw: any): PromotionItem {
  const receivedDate = raw.receivedDate;
  return {
    messageId: raw.messageId,
    notificationMethod: raw.notificationMethod,
    messageHeader: raw.messageHeader,
    messageBody: raw.messageBody,
    readMessageFlg: raw.readMessageFlg,
    deletedMessageFlg: raw.deletedMessageFlg,
    receivedDate: formatReceivedDate(receivedDate),
  };
}

/**
 * Map API promotional-messages response body to PromotionsRetainedRes
 */
export function mapPromotionsRetainedRes(body: any): PromotionsRetainedRes | null {
  if (!body?.promotionalMessagesList) return null;
  const list = body.promotionalMessagesList.map((item: any) => mapPromotionItem(item));
  return {
    transactionsCountDetails: body.transactionsCountDetails ?? {
      recordsCount: 0,
      returnedRecords: 0,
    },
    promotionalMessagesList: list,
  };
}
