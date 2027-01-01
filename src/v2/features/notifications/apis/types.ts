/**
 * Notifications Feature - API Types
 * Request/Response and domain types for notifications and promotions.
 */

/** Payload for notification action (e.g. RequestDetails, ShowGroup) */
export type NotificationPayload = {
  type: string | null;
  id: string | null;
};

/** Single transaction/notification message (Notifications tab) */
export type NotificationItem = {
  messageId: string;
  notificationMethod?: string;
  messageHeader: string;
  messageBody: string;
  parametersList?: { parameterCode: string; parameterValue: string }[];
  readMessageFlg: string;
  deletedMessageFlg?: string;
  receivedDate: string;
  timeFormat?: string;
  date: string;
  eventCode?: string;
  payload: NotificationPayload;
};

/** Single promotional message (Promotions tab) */
export type PromotionItem = {
  messageId: string;
  notificationMethod?: string;
  messageHeader: string;
  messageBody: string;
  readMessageFlg: string;
  deletedMessageFlg?: string;
  receivedDate: string;
};

/** Request: fetch retained notifications (transactions) */
export type NotificationRetainedReq = {
  notificationMethod: string;
  offset: number;
  limit: number;
  relationType: string;
  relationValue: string;
  includeReadMessages?: string;
  includeDeletedMessages?: string;
};

/** Response: retained notifications */
export type NotificationRetainedRes = {
  transactionsCountDetails: {
    recordsCount: number;
    returnedRecords: number;
  };
  retainedMessagesList: NotificationItem[];
};

/** Request: manage notification (read all, clear all, delete one) */
export type NotificationManageReq = {
  functionId?: string;
  messageId?: string;
  messageReadFlag?: boolean;
  messageDeletedFlag?: boolean;
  mode?: string;
};

/** Request: fetch promotions */
export type PromotionsRetainedReq = {
  offset: number;
  limit: number;
};

/** Response: promotions list */
export type PromotionsRetainedRes = {
  transactionsCountDetails: {
    recordsCount: number;
    returnedRecords: number;
  };
  promotionalMessagesList: PromotionItem[];
};

/** Request: mark promotions as read (timestamp) */
export type PromotionsManageReq = {
  timeStamp: string;
};
